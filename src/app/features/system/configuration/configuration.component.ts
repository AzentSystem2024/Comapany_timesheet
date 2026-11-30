import { CommonModule } from '@angular/common';
import { Component, NgModule, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import {
  DxButtonModule,
  DxLoadPanelModule,
  DxNumberBoxModule,
  DxSelectBoxModule,
  DxTextBoxModule,
} from 'devextreme-angular';
import notify from 'devextreme/ui/notify';
import { SystemServicesService } from '../../../services/system-services.service';

@Component({
  selector: 'app-configuration',
  templateUrl: './configuration.component.html',
  styleUrls: ['./configuration.component.scss'],
})
export class ConfigurationComponent implements OnInit {
  isLoading: boolean = false;

  // 12-hour input and AM/PM dropdown
  cutoffTime12: string = '11:00';
  cutoffPeriod: 'AM' | 'PM' = 'PM';
  amPmOptions: string[] = ['AM', 'PM'];

  // Attendance duration thresholds (entered in HH:mm, saved in Minutes to DB)
  halfDayTime: string = '04:00';
  fullDayTime: string = '08:00';

  // Stored original state for cancel/reset
  private initialConfig: any = {};

  constructor(
    private systemServices: SystemServicesService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const logData = JSON.parse(localStorage.getItem('logData') || '{}');
    const isAdmin = logData.isAdmin === true || logData.isAdmin === 1;

    if (!isAdmin) {
      notify('Access restricted. Admin permission required.', 'warning', 3000);
      this.router.navigate(['/timesheet']);
      return;
    }

    this.loadConfiguration();
  }

  /**
   * Computes the 24-hour SQL TIME string (HH:mm:ss) from 12-hour input + AM/PM
   */
  get computed24HourTime(): string | null {
    return this.convertTo24Hour(this.cutoffTime12, this.cutoffPeriod);
  }

  loadConfiguration(): void {
    this.isLoading = true;
    this.systemServices.getConfiguration().subscribe({
      next: (res: any) => {
        this.isLoading = false;
        if (res && res.flag === '1' && res.data) {
          const cfg = res.data;
          const raw24 = cfg.TimesheetCutoffTime || cfg.timesheetCutoffTime || '23:00:00';

          const converted = this.convertFrom24Hour(raw24);
          this.cutoffTime12 = converted.time12;
          this.cutoffPeriod = converted.period;

          const halfMinutes = cfg.HalfDayMinutes || cfg.halfDayMinutes || 240;
          const fullMinutes = cfg.FullDayMinutes || cfg.fullDayMinutes || 480;

          this.halfDayTime = this.minutesToTimeString(halfMinutes);
          this.fullDayTime = this.minutesToTimeString(fullMinutes);

          this.initialConfig = {
            cutoffTime12: this.cutoffTime12,
            cutoffPeriod: this.cutoffPeriod,
            halfDayTime: this.halfDayTime,
            fullDayTime: this.fullDayTime,
          };
        }
      },
      error: (err: any) => {
        this.isLoading = false;
        notify('Failed to load configuration.', 'error', 3000);
      },
    });
  }

  /**
   * Convert 12-hour time string + AM/PM to 24-hour HH:mm:ss.
   * Handles strings both with colon ("11:30") and raw unmasked digits ("1130").
   */
  convertTo24Hour(timeStr: string, period: 'AM' | 'PM'): string | null {
    if (!timeStr) return null;
    const clean = String(timeStr).trim();
    if (!clean) return null;

    let hours = 0;
    let minutes = 0;

    if (clean.includes(':')) {
      const parts = clean.split(':');
      hours = parseInt(parts[0], 10);
      minutes = parts.length > 1 && parts[1].trim() !== '' ? parseInt(parts[1], 10) : 0;
    } else if (/^\d{3,4}$/.test(clean)) {
      if (clean.length === 3) {
        hours = parseInt(clean.substring(0, 1), 10);
        minutes = parseInt(clean.substring(1, 3), 10);
      } else {
        hours = parseInt(clean.substring(0, 2), 10);
        minutes = parseInt(clean.substring(2, 4), 10);
      }
    } else if (/^\d{1,2}$/.test(clean)) {
      hours = parseInt(clean, 10);
      minutes = 0;
    } else {
      return null;
    }

    if (isNaN(hours) || isNaN(minutes)) return null;
    if (hours < 1 || hours > 12 || minutes < 0 || minutes > 59) return null;

    if (period === 'PM' && hours < 12) {
      hours += 12;
    } else if (period === 'AM' && hours === 12) {
      hours = 0;
    }

    const hh = String(hours).padStart(2, '0');
    const mm = String(minutes).padStart(2, '0');
    return `${hh}:${mm}:00`;
  }

  /**
   * Convert 24-hour HH:mm:ss string to 12-hour string (01-12:mm) + AM/PM
   */
  convertFrom24Hour(time24: string): { time12: string; period: 'AM' | 'PM' } {
    if (!time24) return { time12: '11:00', period: 'PM' };
    const parts = time24.split(':').map(Number);
    let hours = isNaN(parts[0]) ? 23 : parts[0];
    const minutes = isNaN(parts[1]) ? 0 : parts[1];

    let period: 'AM' | 'PM' = 'AM';
    if (hours >= 12) {
      period = 'PM';
      if (hours > 12) {
        hours -= 12;
      }
    } else if (hours === 0) {
      hours = 12;
    }

    const time12 = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
    return { time12, period };
  }

  onTimeInputsChanged(): void {
    // Triggers change detection / preview update
  }

  /**
   * Convert HH:mm string (or unmasked digit string like "0400") to total minutes
   */
  timeStringToMinutes(val: string): number {
    if (!val) return 0;
    const clean = String(val).trim();
    let hours = 0;
    let mins = 0;
    if (clean.includes(':')) {
      const parts = clean.split(':');
      hours = parseInt(parts[0], 10) || 0;
      mins = parseInt(parts[1], 10) || 0;
    } else if (/^\d{3,4}$/.test(clean)) {
      if (clean.length === 3) {
        hours = parseInt(clean.substring(0, 1), 10) || 0;
        mins = parseInt(clean.substring(1, 3), 10) || 0;
      } else {
        hours = parseInt(clean.substring(0, 2), 10) || 0;
        mins = parseInt(clean.substring(2, 4), 10) || 0;
      }
    } else if (/^\d{1,2}$/.test(clean)) {
      hours = parseInt(clean, 10) || 0;
      mins = 0;
    }
    return hours * 60 + mins;
  }

  /**
   * Convert total minutes to HH:mm string
   */
  minutesToTimeString(totalMinutes: number): string {
    const mins = totalMinutes || 0;
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
  }

  onClickCancel(): void {
    if (this.initialConfig.cutoffTime12) {
      this.cutoffTime12 = this.initialConfig.cutoffTime12;
      this.cutoffPeriod = this.initialConfig.cutoffPeriod;
      this.halfDayTime = this.initialConfig.halfDayTime;
      this.fullDayTime = this.initialConfig.fullDayTime;
      notify('Changes reverted to saved values.', 'info', 2000);
    }
  }

  onClickSave(): void {
    const formatted24 = this.computed24HourTime;
    if (!formatted24) {
      notify('Please enter a valid time between 01:00 and 12:59.', 'warning', 3000);
      return;
    }

    const halfMinutes = this.timeStringToMinutes(this.halfDayTime);
    const fullMinutes = this.timeStringToMinutes(this.fullDayTime);

    if (!halfMinutes || halfMinutes <= 0) {
      notify('Please enter a valid Half Day time (e.g. 04:00).', 'warning', 3000);
      return;
    }
    if (!fullMinutes || fullMinutes <= 0) {
      notify('Please enter a valid Full Day time (e.g. 08:00).', 'warning', 3000);
      return;
    }
    if (halfMinutes >= fullMinutes) {
      notify('Half Day working time must be less than Full Day working time.', 'warning', 3000);
      return;
    }

    const payload = {
      TimesheetCutoffTime: formatted24,
      HalfDayMinutes: halfMinutes,
      FullDayMinutes: fullMinutes,
    };

    this.isLoading = true;
    this.systemServices.saveConfiguration(payload).subscribe({
      next: (res: any) => {
        this.isLoading = false;
        if (res && res.flag === '1') {
          notify(res.message || 'Configuration saved successfully.', 'success', 3000);
          this.initialConfig = {
            cutoffTime12: this.cutoffTime12,
            cutoffPeriod: this.cutoffPeriod,
            halfDayTime: this.halfDayTime,
            fullDayTime: this.fullDayTime,
          };
        } else {
          notify(res?.message || 'Failed to save configuration.', 'error', 3000);
        }
      },
      error: (err: any) => {
        this.isLoading = false;
        notify('Failed to save configuration: ' + (err?.message || 'Server error'), 'error', 3000);
      },
    });
  }
}

@NgModule({
  imports: [
    CommonModule,
    DxTextBoxModule,
    DxSelectBoxModule,
    DxNumberBoxModule,
    DxButtonModule,
    DxLoadPanelModule,
  ],
  declarations: [ConfigurationComponent],
  exports: [ConfigurationComponent],
})
export class ConfigurationModule {}

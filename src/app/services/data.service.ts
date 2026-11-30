import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { ConfigService } from '../core/config/config.service';

const version = '0.01';

@Injectable({
  providedIn: 'root',
})
export class DataService {
  constructor(
    private http: HttpClient,
    private config: ConfigService,
  ) {}

  private get BaseURL(): string {
    return this.config.apiBaseUrl;
  }

  get_version() {
    return version;
  }

  fetch_customer_name() {
    const logDataString = localStorage.getItem('logData'); // Get from localStorage
    if (logDataString) {
      const logData = JSON.parse(logDataString);
      return {
        customerName: logData.CustomerName || '',
        version: version,
      };
    }
  }

  set_pageLoading_And_Closing_Log(Action: any, PageName: any) {
    const userid = sessionStorage.getItem('UserID');
    const currentPathName = PageName;
    const TOKEN = JSON.parse(localStorage.getItem('logData') || '{}').Token;
    const url = `${this.BaseURL}user/useractivity`;
    const reqBody = {
      USER_ID: userid,
      TITLE: currentPathName,
      ACTION: Action,
      TOKEN: TOKEN,
    };
    return this.http.post(url, reqBody);
  }

  // ==================================================================================
  //              ==================== ACCOUNTS SERVICE ====================
  // ==================================================================================

  Get_User_Facility_List_Data() {
    const userid = sessionStorage.getItem('UserID');
    const url = `${this.BaseURL}facility/getAllUserFacility?userID=${userid}`;
    return this.http.post(url, {});
  }

  Get_GropDown(dropDownField: any) {
    const Url = `${this.BaseURL}dropdown`;
    const reqBody = { name: dropDownField };
    return this.http.post(Url, reqBody);
  }

  getMenuPrevilages(path: string) {
    try {
      const menuItems = JSON.parse(
        localStorage.getItem('sidemenuItems') || '[]',
      );
      const menuItem = menuItems.find((item: any) => item.path === path);

      if (menuItem) {
        const previlages = {
          CanAdd: !!menuItem.CanAdd,
          CanEdit: !!menuItem.CanEdit,
          CanDelete: !!menuItem.CanDelete,
        };
        return previlages;
      }
      return null;
    } catch (err) {
      console.error(err);
      return null;
    }
  }

}

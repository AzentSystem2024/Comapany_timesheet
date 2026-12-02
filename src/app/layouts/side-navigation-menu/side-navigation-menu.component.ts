import { DataService } from 'src/app/services';
import {
  NavigationMenuItem,
  NavigationMenuService,
} from '../navigation/navigation-menu.service';
import {
  Component,
  Output,
  Input,
  EventEmitter,
  ViewChild,
  ElementRef,
  AfterViewInit,
  OnDestroy,
  OnInit,
} from '@angular/core';
import {
  DxTreeViewComponent,
  DxTreeViewTypes,
} from 'devextreme-angular/ui/tree-view';
import * as events from 'devextreme/events';

@Component({
  selector: 'side-navigation-menu',
  templateUrl: './side-navigation-menu.component.html',
  styleUrls: ['./side-navigation-menu.component.scss'],
})
export class SideNavigationMenuComponent
  implements AfterViewInit, OnDestroy, OnInit {
  @ViewChild(DxTreeViewComponent, { static: true })
  menu!: DxTreeViewComponent;

  @Output() selectedItemChanged =
    new EventEmitter<DxTreeViewTypes.ItemClickEvent>();

  @Output() openMenu = new EventEmitter<any>();

  private _selectedItem: string = '';
  private _compactMode = false;
  private _items!: NavigationMenuItem[];
  navigation: NavigationMenuItem[] = [];
  customerInfo: { customerName: any; version: string };

  @Input()
  set selectedItem(value: string) {
    this._selectedItem = value.replace(/^\//, '');
    this.setSelectedItem();
  }

  get selectedItem(): string {
    return this._selectedItem;
  }

  @Input()
  set compactMode(val: boolean) {
    this._compactMode = val;

    if (!this.menu?.instance) return;

    if (val) {
      this.menu.instance.collapseAll();
    } else {
      this.menu.instance.expandItem(this._selectedItem);
    }
  }

  get items() {
    if (!this._items) {
      this._items = this.navigationMenu.toTree(this.navigation);
    }
    return this._items;
  }

  expandedItemKey: string | null = null;

  constructor(
    private elementRef: ElementRef,
    private dataService: DataService,
    private navigationMenu: NavigationMenuService,
  ) { }

  ngOnInit(): void {
    this.navigation = this.navigationMenu.buildNavigation(
      localStorage.getItem('sidemenuItems'),
      localStorage.getItem('logData'),
    );
    const isAdmin = this.navigationMenu.isAdmin(localStorage.getItem('logData'));
    const defaultPath = isAdmin ? 'employee-master' : 'timesheet';
    this.selectedItem = defaultPath;
    this.setSelectedItem();
    this.customerInfo = this.dataService.fetch_customer_name();
  }

  onTreeItemExpanded(e: any): void {
    const expandedItemId = e.itemData?.id;
    this.menu.instance.collapseAll();
    if (!expandedItemId || !this.menu?.instance) return;
    this.menu.instance.expandItem(expandedItemId);
  }

  ngAfterViewInit(): void {
    this.setSelectedItem();

    events.on(this.elementRef.nativeElement, 'dxclick', (e: Event) => {
      this.openMenu.next(e);
    });
  }

  ngOnDestroy(): void {
    events.off(this.elementRef.nativeElement, 'dxclick');
  }

  onItemClick(event: DxTreeViewTypes.ItemClickEvent): void {
    const clickedItem = event.itemData;
    const clickedItemKey = String(clickedItem?.id);

    if (!this.menu?.instance || !clickedItemKey) return;

    // 1. Leaf node? Emit and skip collapse/expand
    if (clickedItem?.path) {
      this.selectedItem = clickedItem.path;
      this.selectedItemChanged.emit(event);
      return;
    }

    const treeView: any = this.menu.instance;

    const clickedGroupID = String(clickedItem.GroupID || '0');

    this.navigation.forEach((i) => {
      const siblingKey = String(i.id);
      if (
        siblingKey !== clickedItemKey &&
        String(i.GroupID || '0') === clickedGroupID
      ) {
        treeView.collapseItem(siblingKey);
      }
    });

    // The TreeView handles the clicked group's expand/collapse through
    // expandEvent="click". Only collapse its siblings here to avoid
    // competing with the widget's built-in click behavior.
  }

  setSelectedItem(): void {
    if (this.menu?.instance && this._selectedItem) {
      const selectedItem = this.navigation.find(
        (item) => item.path === this._selectedItem
      );
      if (!selectedItem) return;

      this.menu.instance.selectItem(selectedItem.id);
      this.expandParentNodes(String(selectedItem.id));
    }
  }

  expandParentNodes(selectedId: string): void {
    const flatItems = this.navigation;
    const itemMap: { [key: string]: any } = {};

    flatItems.forEach((item) => (itemMap[item.id] = item));

    let parentId = itemMap[selectedId]?.GroupID;
    while (parentId && parentId !== '0') {
      const parentItem = itemMap[parentId];
      if (parentItem) {
        this.menu.instance.expandItem(parentItem.id);
        parentId = parentItem.GroupID;
      } else {
        break;
      }
    }
  }

}


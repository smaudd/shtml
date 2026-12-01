export default class UITabs extends HTMLElement {
  constructor() {
    super();
  }
  connectedCallback() {
    this.tabTriggerElements = this.querySelectorAll("button[data-for-tab]");
    this.tabContainerElements = this.querySelectorAll(".tab");
    if (!this.validations()) {
      return;
    }
    this.storedTabLabel = this.dataset.storageLabel;
    this.tabTriggerElements.forEach((element) =>
      element.addEventListener("click", this.handleTab.bind(this)),
    );
    this.showStoredTab()
  }
  validations() {
    if (!this.tabContainerElements.length) {
      console.error("[UITabs]: Tab container elements are missing");
      return false;
    }
    if (!this.tabTriggerElements.length) {
      console.error("[UITabs]: Tab trigger elements are missing");
      return false;
    }
    if (this.tabContainerElements.length !== this.tabTriggerElements.length) {
      console.error(
        "[UITabs]: Tab container elements and tab trigger elements doesnt match",
      );
      return false
    }
    return true
  }
  handleTab(event) {
    localStorage.setItem(this.storedTabLabel, event.target.dataset.forTab);
    const mergedElements = [
      ...this.tabContainerElements,
      ...this.tabTriggerElements,
    ];
    mergedElements.forEach((element) => {
      if (element.classList.contains(event.target.dataset.forTab)) {
        element.classList.add("active");
      } else {
        element.classList.remove("active");
      }
    });
  }
  showStoredTab() {
    let storedTab = localStorage.getItem(this.storedTabLabel);
    if (!storedTab) {
      storedTab = this.tabTriggerElements[0].dataset.forTab;
    }
    this.querySelectorAll(`.${storedTab}`).forEach((element) =>
      element.classList.add("active"),
    );
  }
}

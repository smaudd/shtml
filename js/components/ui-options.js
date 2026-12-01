import attributes from "../lib/attributes.js";
import properties from "../lib/properties.js";

export default class UIOptions extends HTMLElement {
  constructor() {
    super();
  }
  static STORAGE_TAB_LABEL = "UIOptions-tab";
  attributes = {
    id: null,
  };
  searchElement;
  closeElement;
  searchValue = "";
  propertyElements = [];
  connectedCallback() {
    this.uiEditor = document.querySelector("ui-editor");
    this.target = document.body;
    this.classList.add("hidden");
    this.render();
    this.searchElement = this.querySelector("#search");
    this.closeElement = this.querySelector("#close");
    this.searchElement.addEventListener("input", this.handleSearch.bind(this));
    this.closeElement.addEventListener("click", this.handleClose.bind(this));
    document.body.addEventListener("click", this.handleGlobalClick.bind(this));
  }
  show({ target }) {
    if (this.classList.contains("hidden")) {
      this.classList.replace("hidden", "show");
    }
    if (this.targetUiComponent) {
      this.targetUiComponent.classList.remove("active");
    }
    this.targetUiComponent = target.parentElement;
    this.targetUiComponent.classList.add("active");
    this.target = target;
    this.attributes.id = target.id;
    this.renderProperties();
    this.renderAttributes();
  }
  filterProperty([property]) {
    if (!property.startsWith("webkit") && !this.searchValue) {
      return true;
    }
    if (this.searchValue) {
      if (
        property.includes(this.searchValue) &&
        !property.startsWith("webkit")
      ) {
        return true;
      }
    }
    return false;
  }
  renderProperties() {
    this.propertyElements.forEach((element) =>
      element.removeEventListener(
        "input",
        this.handlePropertyChange.bind(this),
      ),
    );
    const computedStyles = getComputedStyle(this.target);
    this.querySelector("#properties-list").innerHTML = /* html */ `
      ${Object.entries(properties)
        .map(([group, values]) => {
          const filteredProperties = Object.entries(values).filter(
            this.filterProperty.bind(this),
          );
          if (filteredProperties.length === 0) return "";
          return /* html */ `
            <li class="property-group">
                <span>${group}</span>
                <ul class="property-fields-list">
                    ${filteredProperties
                      .map(([property, options]) => {
                        const computedValue =
                          this.targetUiComponent.cssElementProperties[property] ||
                          computedStyles[property];
                        let inputField;
                        if (Array.isArray(options)) {
                          inputField = /* html */ `<select name="${property}" value="${computedValue}" data-property>${options.map((val) => `<option value="${val}">${val}</option>`)}</select>`;
                        } else {
                          inputField = /* html */ `<input name=${property} value="${computedValue}" type="text" data-property />`;
                        }
                        return /* html */ `
                        <li class="property-field">
                            <label for="${property}">${property}</label>
                            ${inputField}
                        </li>
                        `;
                      })
                      .join("")}
                </ul>
            </li>
        `;
        })
        .join("")}
    `;
    this.propertyElements = this.querySelectorAll("[data-property]");
    this.propertyElements.forEach((element) =>
      element.addEventListener("input", this.handlePropertyChange.bind(this)),
    );
  }
  renderAttributes() {
    const attributesKeys = Object.keys(this.targetUiComponent.elementAttributes);
    this.querySelector("#attributes-list").innerHTML = /* html */ `
    <div class="attribute-group">
      <span>Attributes</span>
      <ul class="attribute-fields-list">
      ${attributesKeys.map(
        (attribute) => /* html */ `
        <li class="attribute-field">
          <label for="${attribute}">${attribute}</label>
          <input type="text" name="${attribute}" value="${this.target[attribute]}" data-property />
        </li>  
        `,
      ).join("")}
      </ul>
    </div>
    `;
  }
  render() {
    this.innerHTML = /* html */ `
    <ui-tabs data-storage-label="${UIOptions.STORAGE_TAB_LABEL}">
        <div class="tabs">
            <button data-for-tab="styles" class="styles">Styles</button>
            <button data-for-tab="attributes" class="attributes">Attributes</button>
            <button id="close">Cancel</button>
        </div>
        <div class="tab attributes">
            <ul id="attributes-list"></ul>
        </div>
        <div class="tab styles">
            <input id="search" type="search" value="${this.searchValue}" placeholder="Search" />
            <ul id="properties-list"></ul>
        </div>
    </ui-tabs>
    `;
  }
  handleSearch(event) {
    this.searchValue = event.target.value;
    this.renderProperties();
  }
  handleClose() {
    this.target = null;
    this.classList.replace("show", "hidden");
    this.targetUiComponent.classList.remove("active");
  }
  // Implement for minimizing options without losing element focus
  handleMinimize() {

  }
  handlePropertyChange(event) {
    const customEvent = new CustomEvent(
      `ui-options:property-change-${this.targetUiComponent.id}`,
      {
        detail: {
          property: event.target.name,
          value: event.target.value,
        },
      },
    );
    this.dispatchEvent(customEvent);
  }
  handleGlobalClick(event) {
    const clickedAnotherUIElement =
      event.target.parentElement.tagName.toLowerCase() === "ui-element";
    const isChild = this.contains(event.target);
    if (
      this.classList.contains("show") &&
      !clickedAnotherUIElement &&
      !isChild
    ) {
      this.handleClose();
    }
  }
}

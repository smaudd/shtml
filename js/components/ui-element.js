import attributes from "../lib/attributes.js";

export default class UIElement extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {
    this.optionsComponent = document.querySelector("ui-options");
    this.render();
    this.element.addEventListener("focus", this.handleFocus.bind(this));
    this.optionsComponent.addEventListener(
      `ui-options:property-change-${this.id}`,
      this.handlePropertyChange.bind(this),
    );
  }
  render() {
    this.styleTag = document.createElement("style");
    this.elementTagName = this.dataset.tagName.toLowerCase();
    this.element = document.createElement(this.elementTagName);
    this.elementAttributes = {
      ...attributes[this.elementTagName],
      ...attributes.all,
    };
    for (const key of Object.keys(this.elementAttributes)) {
      this.element[key] = this.dataset[key];
    }
    this.element.innerHTML = this.dataset.html;
    this.element.id = this.dataset.elementId;
    // if (!attributes[this.elementTagName]) {
      this.element.contentEditable = true;
    // }
    this.appendChild(this.element);
    this.appendChild(this.styleTag);
    this.updateStyleTag();
  }
  updateStyleTag() {
    this.styleTag.innerHTML = `
    #${this.id}{${this.elementTagName}{${Object.entries(this.properties)
      .map(([key, value]) => `${key}:${value};`)
      .join("")}}}
    `;
  }
  handlePropertyChange(event) {
    const { detail } = event;
    this.properties[detail.property] = detail.value;
    this.updateStyleTag();
  }
  handleFocus() {
    this.optionsComponent.show({
      target: this.element,
    });
  }
  export() {
    return {
      id: this.element.id,
      tagName: this.elementTagName,
      properties: this.properties,
      attributes: this.attrs,
      innerHTML: this.element.innerHTML,
    }
  }
}

import attributes from "../lib/attributes.js";

export default class UIEditor extends HTMLElement {
  static EDITOR_SAVE = "UIEditor-save";
  elements = [];
  uiElementInstances = [];
  constructor() {
    super();
  }
  connectedCallback() {
    this.elements =
      JSON.parse(localStorage.getItem(UIEditor.EDITOR_SAVE)) ||
      this.querySelectorAll("*");
    this.render();
    this.autosave();
  }
  async render() {
    this.innerHTML = "";
    for (const element of this.elements) {
      const uiElement = document.createElement("ui-element");
      uiElement.originalElement = element;
      uiElement.dataset.tagName = element.tagName.toLowerCase();
      uiElement.dataset.html = element.innerHTML;
      uiElement.dataset.elementId = element.id;
      uiElement.cssElementProperties = element.cssElementProperties;
      uiElement.elementAttributes = element.elementAttributes;
      uiElement.id = this.randomString();
      this.uiElementInstances.push(uiElement);
      this.appendChild(uiElement);
    }
  }
  randomString() {
    const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let result = "";
    for (let i = 0; i <= 8; i++) {
      const alphabetIndex = parseInt((Math.random() * 100) % alphabet.length);
      if (Math.random() > 0.5) {
        result += alphabet[alphabetIndex].toLowerCase();
      } else {
        result += alphabet[alphabetIndex];
      }
    }
    return result;
  }
  autosave() {
    window.autosaveInterval = setInterval(() => {
      const json = this.uiElementInstances.map((el) => el.export());
      localStorage.setItem(UIEditor.EDITOR_SAVE, JSON.stringify(json));
    }, 300);
  }
}

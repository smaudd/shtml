import attributes from "../lib/attributes.js";

export default class UIEditor extends HTMLElement {
  static EDITOR_SAVE = "UIEditor-save";
  elements = [];
  uiElementInstances = [];
  constructor() {
    super();
  }
  connectedCallback() {
    // this.elements = this.querySelectorAll("*");
    this.elements =
      JSON.parse(localStorage.getItem(UIEditor.EDITOR_SAVE)) ||
      this.querySelectorAll("*");
    this.render();
    this.autosave();
  }
  render() {
    this.innerHTML = "";
    this.elements.forEach((element) => {
      const uiElement = document.createElement("ui-element");
      uiElement.dataset.tagName = element.tagName;
      uiElement.dataset.html = element.innerHTML;
      uiElement.dataset.elementId = element.id;
      uiElement.properties = element.properties || {};
      uiElement.attrs = element.attributes || {};
      const elementAttributes = attributes[element.tagName.toLowerCase()];
      if (elementAttributes) {
        for (const attribute of Object.keys(elementAttributes)) {
          uiElement.dataset[attribute] = element[attribute];
        }
      }
      uiElement.id = this.randomString();
      this.uiElementInstances.push(uiElement);
      this.appendChild(uiElement);
    });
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
    setInterval(() => {
      const json = this.uiElementInstances.map((el) => el.export());
      localStorage.setItem(UIEditor.EDITOR_SAVE, JSON.stringify(json));
    }, 5000);
  }
}

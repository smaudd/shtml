import UIEditor from "./components/ui-editor.js";
import UIElement from "./components/ui-element.js";
import UIOptions from "./components/ui-options.js";
import UITabs from "./components/ui-tabs.js";

customElements.define("ui-editor", UIEditor);
customElements.define("ui-element", UIElement);
customElements.define("ui-options", UIOptions);
customElements.define("ui-tabs", UITabs);

window.storage = function () {
  return JSON.parse(localStorage.getItem(UIEditor.EDITOR_SAVE));
};

window.cleanStorage = function () {
  localStorage.removeItem(UIEditor.EDITOR_SAVE);
  clearInterval(window.autosaveInterval);
};

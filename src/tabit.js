function Tabit(selector) {
    this.container = document.querySelector(selector);
    if (!this.container) {
        console.error(`Tabit: No container found for selector '${selector}' `);
        return;
    }
    // lấy ra tabs và kiểm tra nó > 0 và chuyển nó về thành mảng để dùng Map
    this.tabs = Array.from(this.container.querySelectorAll("li a"));
    if (!this.tabs.length) {
        console.error(`Tabit: No tabs found inside the container`);
        return;
    }
    // Lấy ra thuộc tính trong thẻ
    this.panels = this.tabs
        .map((tab) => {
            const panel = document.querySelector(tab.getAttribute("href"));
            // Kiểm tra 1 selector không trùng với panel
            if (!panel) {
                console.error(`Tabit: No panel found for selector '${tab.getAttribute("href")}'`);
            }
            return panel;
        })
        .filter(Boolean);
    // filter sẽ loại bỏ những phần tử Falsy
    if (this.tabs.length != this.panels.length) {
        return;
    }
    this._originalHTML = this.container.innerHTML;
    this._init();
}

Tabit.prototype._init = function () {
    this._activeTab(this.tabs[0]);

    this.tabs.forEach((tab) => {
        tab.onclick = (event) => {
            this._handleTabClick(event, tab);
        };
    });
};

Tabit.prototype._handleTabClick = function (event, tab) {
    // loại bỏ hành vi nhảy đến Id đó tương ứng và url không còn hiện cái id
    event.preventDefault();
    this._activeTab(tab);
};

Tabit.prototype._activeTab = function (tab) {
    this.tabs.forEach((t) => {
        t.closest("li").classList.remove("tabit--active");
    });

    tab.closest("li").classList.add("tabit--active");

    this.panels.forEach((panel) => (panel.hidden = true));

    const panelActive = document.querySelector(tab.getAttribute("href"));
    panelActive.hidden = false;
};

Tabit.prototype.switch = function (input) {
    let tabToActive = null;

    if (typeof input === "string") {
        tabToActive = this.tabs.find((tab) => tab.getAttribute("href") === input);
        if (!tabToActive) {
            console.error(`Tabit: No panel found with ID '${input}'`);
            return;
        }
    } else if (this.tabs.includes(input)) {
        tabToActive = input;
    }

    if (!tabToActive) {
        console.error(`Tabit: Invalid input '${input}'`);
        return;
    }

    this._activeTab(tabToActive);
};
Tabit.prototype.destroy = function () {
    this.container.innerHTML = this._originalHTML;
    this.panels.forEach((panel) => (panel.hidden = false));
    this.container = null;
    this.tabs = null;
    this.panels = null;
};

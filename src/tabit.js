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
    this._init();
}

Tabit.prototype._init = function () {
    const tabActive = this.tabs[0];
    // Muốn style thì lấy class tabit--active qua css làm khi muốn tab nào đang hoạt động
    tabActive.closest("li").classList.add("tabit--active");

    //  ẩn hết các panel
    this.panels.forEach((panel) => {
        panel.hidden = true;
    });

    // mặc định là tabs đầu tiên active thì panel đầu tiên cũng active
    const panelActive = this.panels[0];
    panelActive.hidden = false;
    // Chuyển tab
    this.tabs.forEach((tab) => {
        tab.onclick = (event) => {
            this._handleTabClick(event, tab);
        };
    });
};

Tabit.prototype._handleTabClick = function (event, tab) {
    // loại bỏ hành vi nhảy đến Id đó tương ứng và url không còn hiện cái id
    event.preventDefault();

    this.tabs.forEach((tab) => {
        tab.closest("li").classList.remove("tabit--active");
    });

    tab.closest("li").classList.add("tabit--active");

    // làm tương tự cho panels
    this.panels.forEach((panel) => {
        panel.hidden = true;
    });

    const panelActive = document.querySelector(tab.getAttribute("href"));
    panelActive.hidden = false;
};

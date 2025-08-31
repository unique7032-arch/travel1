class Container1 {
    constructor(data,containerSelector) {
        this.data = data;
        this.containerSelector = document.querySelector(containerSelector);
    }
    render() {
        this.data.forEach((item) => {
            const outer = document.createElement("div");
            outer.classList.add("outer");
    
            const left = document.createElement("div");
            left.classList.add("left");
            const icon = document.createElement("img");
            icon.classList.add("icon");
            icon.setAttribute("src", "");
    
            const infodiv = document.createElement("div");
            infodiv.classList.add("infodiv");
            const name = document.createElement("h3");
            name.classList.add("name");
            name.textContent = item.name;
            const symbol = document.createElement("p");
            symbol.classList.add("symbol");
            symbol.textContent = item.symbol;
            infodiv.appendChild(name);
            infodiv.appendChild(symbol);
    
            left.appendChild(icon);
            left.appendChild(infodiv);
    
            const right = document.createElement("div");
            right.classList.add("right");
            const price = document.createElement("p");
            price.classList.add("price");
            price.textContent = item.price;
            right.appendChild(price);
    
            outer.appendChild(left);
            outer.appendChild(right);
    
            this.containerSelector.appendChild(outer);
    
        });
    
    };
};



const coins = [
    {
        name: "Gold",
        icon: "",
        symbol: "XUE",
        price: 3355.6535464
    },
    {
        name: "Gold",
        icon: "",
        symbol: "XUE",
        price: 3355.6535464
    },
    {
        name: "Gold",
        icon: "",
        symbol: "XUE",
        price: 3355.6535464
    },

];

const containers=new Container1(coins,".container");

containers.render();


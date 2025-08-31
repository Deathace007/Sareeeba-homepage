export const themeSelector = {
    Savor: {
        cartdefault: '.cart-drawer__dialog',
        cartIcon: "cart-icon",
        overlay: '.cart-drawer__close-button',
        cart_count: '.cart-bubble__text^span',
        atcButton : "add-to-cart-component",// optional for cart page
        productForm: "product-form-component", // optional for cart page
    },
    Pitch: {
        cartdefault: '.cart-drawer__dialog',
        cartIcon: "cart-icon",
        overlay: '.cart-drawer__close-button',
        cart_count: '.cart-bubble__text^span',
        atcButton : "add-to-cart-component",// optional for cart page
        productForm: "product-form-component", // optional for cart page
    },
    Avenue: {
        cartdefault: undefined,
        cartIcon: "a[href$='/cart']",
        cart_count: '.cartCountSelector',
    },
    Grid: {
        cartdefault: undefined,
        cartIcon: "a[href$='/cart']",
        cart_count: '.cart-count-number',
    },
    District: {
        cartdefault: undefined,
        cartIcon: "a[href$'/cart']",
        cart_count: 'span[data-cart-button-count]',
    },
    Envy: {
        cartdefault: 'cart-drawer',
        cartIcon: "a[href$='/cart']",
        overlay: '.global-drawer__overlay',
        cart_count: '.cart-item-count-bubble',
    },
    Atlantic: {
        cartdefault: '.sidebar-drawer-container',
        cartIcon: 'button[data-cart-mini-toggle]',
        cart_count: 'span[data-cart-mini-count]',
    },
    Capital: {
        cartdefault: 'cart-drawer',
        cartIcon: "a[href$='/cart']",
        overlay: '.global-drawer__overlay',
        cart_count: '.cart-item-count-bubble',
    },
    Responsive: {
        cartdefault: ".cart-notification",
        cartIcon: "a[href$='/cart']",
        cart_count: '.cart_count',
        overlay: '.fancybox-close',
    },
    Testament: {
        cartdefault: '#slideout-ajax-cart',
        cartIcon: "button[aria-label='Open cart']",
        overlay: '.site-overlay',
        cart_count: '.js-cart-count',
    },
    Icon: {
        cartdefault: '#slideout-ajax-cart',
        cartIcon: "a[href$='/cart']",
        overlay: '.site-overlay',
        cart_count: '.js-cart-count',
    },
    'Mr Parker': {
        cartdefault: '#slideout-ajax-cart',
        cartIcon: "button[aria-label='Open cart']",
        overlay: '.site-overlay',
        cart_count: '.js-cart-count',
    },
    Kingdom: {
        cartdefault: '.sidebar__cart',
        cartIcon: "a[href$='/cart']",
        overlay: '.cart-overlay-background',
        cart_count: 'span[data-header-cart-count]',
    },
    Flow: {
        cartdefault: 'cart-drawer',
        cartIcon: "a[href$='/cart']",
        cart_count: '.cart-item-count-bubble',
    },
    Xtra: {
        cartdefault: '#cart',
        cartIcon: "a[href$='/cart']",
        overlay: '.overlay-close-clipping',
        cart_count: '#cart-count',
    },
    Stiletto: {
        cartdefault: '.quick-cart',
        cartIcon: "a[href$='/cart']",
        cart_count: 'span[data-js-cart-count]',
    },
    Yuva: {
        cartdefault: '#mini__cart',
        cartIcon: "a[href$='/cart']",
        cart_count: 'span[data-cart-count]',
    },
    Empire: {
        cartdefault: undefined,
        cartIcon: "a[href$='/cart']",
    },
    Retina: {
        cartdefault: '.cart-drawer__overlay',
        cartIcon: "a[href$='/cart']",
        cart_count: '.header-controls__cart-count',
    },
    Boost: {
        cartdefault: undefined,
        cartIcon: "a[href$='/cart']",
        cart_count: '.header-cart__count',
    },
    Vantage: {
        cartdefault: '#slideout-ajax-cart',
        cartIcon: "button[aria-label='Open cart']",
        overlay: '.site-overlay',
        cart_count: '.js-cart-count',
    },
    Parallax: {
        cartdefault: "form[id='cart']",
        cartIcon: "a[href$='#cart']",
        cart_count: "a[href='#cart']^span",
    },
    Blockshop: {
        cartdefault: 'drawer-element',
        cartIcon: "a[aria-label='Cart']",
        overlay: "button[aria-label='close']",
    },
    Canopy: {
        cartdefault: '#shopify-section-cart-drawer',
        cartIcon: "a[href$='/cart']",
        overlay  : '#page-overlay',
        cart_count: '.inner-count'
    },
    Fashionopolism: {
        cartdefault: '#slideout-ajax-cart',
        cartIcon: "a[href$='/cart']",
        overlay: '.site-overlay',
        cart_count: '.js-cart-count',
    },
    Reformation: {
        cartdefault: 'cart-drawer',
        cartIcon: "a[id='cart-drawer-toggle']",
        cart_count: '.thb-item-count',
        overlay: '.click-capture',
    },
    Woodstock: {
        cartdefault: 'cart-drawer',
        cartIcon: "a[href$='/cart']",
        overlay: '#CartDrawer-Overlay',
        cart_count: '.cart-count-bubble^span',
    },
    Baseline: {
        cartdefault: '#modals-rightDrawer',
        cartIcon: "a[href$='/cart']",
        cart_count: "span[x-text='$store.cartCount.count']",
    },
    Aurora: {
        cartdefault: 'cart-drawer',
        cartIcon: "button[data-sidebar-id='CartDrawer']",
        overlay: '.body-overlay',
        cart_count: '#CartCount^span',
    },
    Eurus: {
        cartdefault: '.drawer',
        cartIcon: "a[href$='/cart']",
        overlay: '#CartDrawer-Overlay',
        cart_count: '#cart-icon-bubble^span',
    },
    Venue: {
        cartdefault: '#modal-cart',
        cartIcon: "a[href$='/cart']",
        cart_count: '.cart-count-bubble^items-count',
        overlay: '.modal__overlay',
    },
    Blum: {
        cartdefault: '.cart-drawer',
        cartIcon: "a[href$='/cart']",
        cartNoti: '#cartNotificationPanel',
        cart_count: '.cart-count-number',
    },
    Shapes: {
        cartdefault: '#modals-rightDrawer',
        cartIcon: "button[id='CartButton']",
    },
    Local: {
        ccartdefault: 'sidebar-drawer',
        cartIcon: "a[data-js-sidebar-handle]",
        cart_count: "span[data-header-cart-count]",
        cart_total: "span[data-header-cart-total]"
    },
    Expanse: {
        cartdefault: '.cart-drawer',
        cartIcon: "a[href$='/cart']",
        cart_count: '.cart-link__bubble-num',
    },
    'Palo Alto': {
        cartdefault: '.cart-drawer',
        cartIcon: "a[href$='/cart']",
    },
    Impulse: {
        cartdefault: '#CartDrawer',
        cartIcon: "a[href$='/cart']",
    },
    Pipeline: {
        cartdefault: "section[data-section-type='cart-drawer']",
        cartIcon: "a[href$='/cart']",
        overlay: 'span[data-drawer-underlay]',
    },
    Motion: {
        cartdefault: '#CartDrawer',
        cartIcon: "a[href$='/cart']",
    },
    Focal: {
        cartdefault: 'cart-drawer',
        cartIcon: "a[href$='/cart']",
        cart_count: 'cart-count',
    },
    Concept: {
        cartdefault: 'cart-drawer',
        cartIcon: "a[href$='/cart']",
        overlay: "overlay-element[aria-controls='CartDrawer']",
        cart_count: 'cart-count',
    },
    Broadcast: {
        cartdefault: 'cart-drawer',
        cartIcon: "a[href$='/cart']",
        overlay: '.drawer__underlay',
        cart_count: 'cart-count',
    },
    Impact: {
        cartdefault: 'cart-drawer',
        cartIcon: "a[href$='/cart']",
        cart_count: '.count-bubble^span',
    },
    'Be Yours': {
        cartdefault: '.cart-drawer',
        cartIcon: 'cart-drawer',
        cart_count: '.cart-count-bubble^span',
    },
    Symmetry: {
        cartdefault: '.drawer',
        cartIcon: "a[href$='/cart']",
        overlay: '.overlay',
        cart_count: '.cart-link__count',
    },
    Debutify: {
        cartdefault: '#CartDrawer',
        cartIcon: "a[href$='/cart']",
        overlay: '.overlay-drawer',
        cart_count: '.cart-count',
    },
    Prestige: {
        cartdefault: 'cart-drawer',
        cartIcon: "a[href$='/cart']",
    },
    Rosyz: {
        cartdefault: '.mini-cart-content',
        cartIcon: '.header-cart-icon',
        cart_count: '.site-header__cart-indicator',
        overlay: '.overlaycart',
    },
    Minimalin: {
        cartdefault: '#ltn__utilize-cart-menu',
        cartIcon: '.mini-cart-icon',
        cart_count: '.bigcounter',
        overlay: '.ltn__utilize-overlay',
    },
    Relax:{
        cartIcon: "a[href$='/cart']",
        cartNoti: "cart-sidebar",
        cart_count: '.cart-count-bubble^span'
    },
    "Sense": {
        cartdefault: '.drawer',
        cartIcon: "a[href$='/cart']",
        cart_count: '.cart-count-bubble^span',
        overlay: '.drawer__close',
    },
    "Craft":{
        cartdefault: '.drawer',
        cartIcon: ".cart-link",
        cart_count: '.cart-count',
        overlay: '.drawer__close',
        atcButton : ".product-add-to-cart",// optional for cart page
        productForm: ".shopify-product-form", // optional for cart page
    },
    Ella:{
        cartdefault: '#halo-cart-sidebar',
        cartIcon: "a[data-cart-sidebar]",
        cart_count: '.cart-count-bubble^span',
        overlay: '.background-overlay',
    },
    w4Default: {
        cartdefault: '.drawer',
        cartIcon: "a[href$='/cart']",
        overlay: '.drawer__close',
        cart_count: '.cart-count-bubble^span',
        cartNoti: '#cart-notification', //optional for cart noti
        atcButton : "product-form button[name='add']",// optional for cart page
        productForm: "product-form", // optional for cart page
    },
    w4DefaultV2: {    
       cartdefault: '.cart-drawer__dialog',
        cartIcon: "cart-icon",
        overlay: '.cart-drawer__close-button',
        cart_count: '.cart-bubble__text^span',
        atcButton : "add-to-cart-component",// optional for cart page
        productForm: "product-form-component", // optional for cart page
    }
};


const themeDefaultV2 = ["Savor", "Pitch", "Horizon", "Atelier", "Tinker", "Vessel", "Ritual", "Dwell", "Heritage", "Fabric"]

const myEvent = new CustomEvent('opencart', {
    detail: { message: 'Xin chào từ custom event!' },
});

export const openCartDrawer = () => {
    try {
        const cartDrawerBackground = document.getElementById('wizz4-cart-drawer-background');
        const cartDrawer = document.getElementById('wizz4-cart-drawer');
        if (cartDrawer && cartDrawerBackground && !cartDrawer.className.includes('visible')) {
            document.body.classList.add('no-scroll');
            cartDrawerBackground.classList.add('wizz4-visible');
            cartDrawer.classList.add('wizz4-visible');
            fetch(`/apps/cart-agapi?action=cart&cartId=${Window.snapCart.cartConfig.id}`);
        }
    } catch (error) {
        console.log({ error });
    }
};

const floatingCartAction = () => {
    (async () => {
        const createStickyButton = (itemCount, theme) => {
            const newDiv = document.createElement('div');
            newDiv.className = 'snapCartStickyButton';
            newDiv.innerHTML = Window.snapCart.stickyButtonConfig.element;
            newDiv.style.display = 'none';
            document.body.appendChild(newDiv);
            const quantity_stickyButton = document.getElementsByClassName('quantity_snapCartStickyButton')[0];
            quantity_stickyButton.innerHTML = itemCount;
            const stylesCart = document.getElementsByClassName('styles_snapCartStickyButton')[0];
            switch (theme) {
                case 'Symmetry':
                    stylesCart.style.zIndex = '8000';
                    break;
                default:
                    stylesCart.style.zIndex = '2147483638';
                    break;
            }
        };
        const themeName = Shopify.theme.schema_name;

        if (!Window.snapCart?.stickyButtonConfig?.isActive) return;

        const res = await fetch(`https://${Window.snapCart.shopDomain}/cart.js`);
        const cartState = await res.json();
        createStickyButton(cartState.item_count, themeName);
        const snapCartStickyElement = document.getElementsByClassName('snapCartStickyButton')[0];

        if (Window.snapCart.template !== 'cart') {
            if (Window.snapCart.stickyButtonConfig.hideWhenCartEmpty === true) {
                if (cartState.item_count !== 0) {
                    if (Window.snapCart.stickyButtonConfig.isActive === true) {
                        snapCartStickyElement.style.display = 'block';
                    }
                }
            } else if (Window.snapCart.stickyButtonConfig.isActive === true) {
                snapCartStickyElement.style.display = 'block';
            }
        }
        // handle visible when cart empty
        const fetchCart = async () => {
            try {
                const res = await fetch(`https://${Window.snapCart.shopDomain}/cart.js`);
                const cartState = await res.json();
                if (Window.snapCart.template !== 'cart') {
                    if (cartState.item_count === 0 && Window.snapCart.stickyButtonConfig.hideWhenCartEmpty === true) {
                        snapCartStickyElement.style.display = 'none';
                    } else {
                        snapCartStickyElement.style.display = 'block';
                    }
                }

                const quantity_stickyButton = document.getElementsByClassName('quantity_snapCartStickyButton')[0];
                quantity_stickyButton.innerHTML = cartState.item_count;
            } catch (error) {}
        };
        fetchCart();
        const action_stickyButton = document.getElementsByClassName('styles_snapCartStickyButton')[0];
        if (action_stickyButton) {
            // Set position variables dynamically
            const setIconPosition = () => {
                const position =
                    window.innerWidth > 500
                        ? Window.snapCart.stickyButtonConfig.buttonSettings.desktop
                        : Window.snapCart.stickyButtonConfig.buttonSettings.mobile;
                switch (position) {
                    case 'top-left':
                        document.documentElement.style.setProperty('--sticky-button-top', '16px');
                        document.documentElement.style.setProperty('--sticky-button-left', '20px');
                        document.documentElement.style.setProperty('--sticky-button-bottom', 'initial');
                        document.documentElement.style.setProperty('--sticky-button-right', 'initial');
                        break;
                    case 'top-right':
                        document.documentElement.style.setProperty('--sticky-button-top', '16px');
                        document.documentElement.style.setProperty('--sticky-button-left', 'initial');
                        document.documentElement.style.setProperty('--sticky-button-bottom', 'initial');
                        document.documentElement.style.setProperty('--sticky-button-right', '20px');
                        break;
                    case 'middle-left':
                        document.documentElement.style.setProperty('--sticky-button-top', 'initial');
                        document.documentElement.style.setProperty('--sticky-button-left', '20px');
                        document.documentElement.style.setProperty(
                            '--sticky-button-bottom',
                            `calc(50% - ${Window.snapCart.stickyButtonConfig.buttonSettings.btnSize / 2}px)`,
                        );
                        document.documentElement.style.setProperty('--sticky-button-right', 'initial');
                        break;
                    case 'middle-right':
                        document.documentElement.style.setProperty('--sticky-button-top', 'initial');
                        document.documentElement.style.setProperty('--sticky-button-left', 'initial');
                        document.documentElement.style.setProperty(
                            '--sticky-button-bottom',
                            `calc(50% - ${Window.snapCart.stickyButtonConfig.buttonSettings.btnSize / 2}px)`,
                        );
                        document.documentElement.style.setProperty('--sticky-button-right', '20px');
                        break;
                    case 'bottom-left':
                        document.documentElement.style.setProperty('--sticky-button-top', 'initial');
                        document.documentElement.style.setProperty('--sticky-button-left', '20px');
                        document.documentElement.style.setProperty('--sticky-button-bottom', '16px');
                        document.documentElement.style.setProperty('--sticky-button-right', 'initial');
                        break;
                    case 'bottom-right':
                        let bottom =  '16px';
                        if(Shopify.shop == "51a095-jq.myshopify.com"){
                            if(window.innerWidth < 500){
                                bottom = '65px';
                            }else{
                                bottom = "90px"
                            }
                        }
                        document.documentElement.style.setProperty('--sticky-button-top', 'initial');
                        document.documentElement.style.setProperty('--sticky-button-left', 'initial');
                        document.documentElement.style.setProperty('--sticky-button-bottom',bottom);
                        document.documentElement.style.setProperty('--sticky-button-right', '20px');
                        break;
                }
            };
            setIconPosition();
            window.addEventListener('resize', setIconPosition);

            // handle action on click
            function handleAction(theme) {
                let cartDrawer;
                switch (theme) {
                    case 'Be Yours':
                        cartDrawer = document.getElementsByClassName('cart-drawer-container')[0];
                        action_stickyButton.style.zIndex = '19';
                        cartDrawer.classList.add('menu-opening');
                        cartDrawer.setAttribute('open', '');
                        break;
                    case 'Symmetry':
                        cartDrawer = document.querySelector('cart-drawer');
                        action_stickyButton.style.zIndex = '8000';
                        cartDrawer.setAttribute('open', '');
                        cartDrawer.setAttribute('aria-hidden', 'false');
                        break;
                    case 'Shapes':
                        cartDrawer = document.querySelector('cart-drawer');
                        action_stickyButton.style.zIndex = '8000';
                        cartDrawer.setAttribute('open', '');
                        cartDrawer.setAttribute('aria-hidden', 'false');
                        break;

                    case 'Motion':
                        Shopify.theme.cartDrawer.open();
                        break;
                    default:
                        const schema_theme = Shopify.theme.schema_name;
                        const keys = Object.keys(themeSelector);
                        if (keys.includes(schema_theme)) {
                            if (themeSelector[schema_theme]?.cartIcon) {
                                const cartBtn = document.querySelector(themeSelector[schema_theme]?.cartIcon);
                                if (cartBtn) {
                                    if (Window.snapCart.cartConfig.isActive)
                                        cartBtn.click = function (e) {
                                            document.dispatchEvent(myEvent);
                                            openCartDrawer();
                                        };
                                    cartBtn.click();
                                }
                            }
                        }else if(themeDefaultV2.includes(schema_theme)){
                            if (themeSelector['w4DefaultV2']?.cartIcon) {
                                const cartBtn = document.querySelector(themeSelector['w4DefaultV2']?.cartIcon);
                                if (cartBtn) {
                                    if (Window.snapCart.cartConfig.isActive) {
                                        cartBtn.click = function () {
                                            document.dispatchEvent(myEvent);
                                            openCartDrawer();
                                        };
                                    }
                                    cartBtn.click();
                                }
                            }
                        } else {
                            if (themeSelector['w4Default']?.cartIcon) {
                                const cartBtn = document.querySelector(themeSelector['w4Default']?.cartIcon);
                                if (cartBtn) {
                                    if (Window.snapCart.cartConfig.isActive) {
                                        cartBtn.click = function () {
                                            document.dispatchEvent(myEvent);
                                            openCartDrawer();
                                        };
                                    }
                                    cartBtn.click();
                                }
                            }
                        }
                        break;
                }
            }

            class CartWatcher {
                init() {
                    this.emitCartChanges().then(() => {
                        this.observeCartChanges();
                    });
                }

                async fetchCart() {
                    const response = await fetch('/cart.js');
                    return response.json();
                }

                storeCart(cart) {
                    localStorage.setItem('cart', JSON.stringify(cart));
                }

                storedCart() {
                    return JSON.parse(localStorage.getItem('cart')) || { items: [] };
                }

                findCartChanges(oldCart, newCart) {
                    const onlyInLeft = (l, r) => l.filter((li) => !r.some((ri) => li.key == ri.key));
                    let result = {
                        added: onlyInLeft(newCart.items, oldCart.items),
                        removed: onlyInLeft(oldCart.items, newCart.items),
                    };

                    oldCart.items.forEach((oi) => {
                        const ni = newCart.items.find((i) => i.key == oi.key && i.quantity != oi.quantity);
                        if (!ni) return;
                        let quantity = ni.quantity - oi.quantity;
                        let item = { ...ni };
                        item.quantity = Math.abs(quantity);
                        quantity > 0 ? result.added.push(item) : result.removed.push(item);
                    });

                    return result;
                }

                async emitCartChanges() {
                    const newCart = await this.fetchCart();
                    const oldCart = this.storedCart();
                    const changes = this.findCartChanges(oldCart, newCart);

                    const event = new CustomEvent('cart_changed', { detail: changes });
                    window.dispatchEvent(event);

                    this.storeCart(newCart);
                }

                observeCartChanges() {
                    const cartObserver = new PerformanceObserver((list) => {
                        list.getEntries().forEach((entry) => {
                            const isValidRequestType = ['xmlhttprequest', 'fetch'].includes(entry.initiatorType);
                            const isCartChangeRequest = /\/cart\//.test(entry.name);
                            if (isValidRequestType && isCartChangeRequest) {
                                this.emitCartChanges();
                            }
                        });
                    });
                    cartObserver.observe({ entryTypes: ['resource'] });
                }
            }

            const myCartWatcher = new CartWatcher();
            myCartWatcher.init();
            //action on click
            action_stickyButton.addEventListener('click', () => {
                if (Window.snapCart.stickyButtonConfig.buttonSettings.actionBtnOnClick === 'default') {
                    handleAction(themeName);
                } else if (Window.snapCart.stickyButtonConfig.buttonSettings.actionBtnOnClick === 'cart-page') {
                    window.location.href = '/cart';
                } else {
                    window.location.href = '/checkout';
                }
            });
        }
        window.addEventListener('cart_changed', (e) => {
            fetchCart();
        });
    })();
};
floatingCartAction();

export const themeSelector = {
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
        cartdefault: '.cart-notification',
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
        overlay: '#page-overlay',
        cart_count: '.inner-count',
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
        cartIcon: 'a[data-js-sidebar-handle]',
        cart_count: 'span[data-header-cart-count]',
        cart_total: 'span[data-header-cart-total]',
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
    Relax: {
        cartIcon: "a[href$='/cart']",
        cartNoti: 'cart-sidebar',
        cart_count: '.cart-count-bubble^span',
    },
    Sense: {
        cartdefault: '.drawer',
        cartIcon: "a[href$='/cart']",
        cart_count: '.cart-count-bubble^span',
        overlay: '.drawer__close',
    },
    Craft: {
        cartdefault: '.drawer',
        cartIcon: '.cart-link',
        cart_count: '.cart-count',
        overlay: '.drawer__close',
        atcButton: '.product-add-to-cart', // optional for cart page
        productForm: '.shopify-product-form', // optional for cart page
    },
    Ella: {
        cartdefault: '#halo-cart-sidebar',
        cartIcon: 'a[data-cart-sidebar]',
        cart_count: '.cart-count-bubble^span',
        overlay: '#halo-cart-sidebar .halo-sidebar-close',
    },
    Nitro: {
        cartdefault: '#bee-mini_cart',
        cartIcon: "a[href$='/cart']",
        cart_count: '.bee-count-box',
        overlay: '.bee-drawer__close',
    },
    Smtry: {
        cartdefault: 'cart-drawer',
        cartIcon: "a[href$='/cart']",
        cart_count: '.cart-link__count',
        overlay: '.drawer__close-btn',
    },
    w4Default: {
        cartdefault: '.drawer',
        cartIcon: "a[href$='/cart']",
        overlay: '.drawer__close',
        cart_count: '.cart-count-bubble^span',
        cartNoti: '#cart-notification', //optional for cart noti
        atcButton: "product-form button[name='add']", // optional for cart page
        productForm: 'product-form', // optional for cart page
    },
    w4DefaultV2: {
        cartdefault: '.cart-drawer__dialog',
        cartIcon: 'cart-icon',
        overlay: '.cart-drawer__close-button',
        cart_count: '.cart-bubble__text^span',
        atcButton: "button[name='add']", // optional for cart page
        productForm: 'product-form-component', // optional for cart page
    },
    Lushy: {
        cartdefault: '.mini-cart-content',
        cartIcon: '.cardraw',
        cart_count: '.site-header__cart-indicator',
        overlay: '.overlaycart',
    },
    "Minimog - OS 2.0": {
        cartdefault: '#MinimogCartDrawer',
        cartIcon: '.m-cart-icon-bubble',
        cart_count: '.m-cart-count-bubble',
        overlay: '.m-cart-drawer__close',
    },
};

const themeDefaultV2 = ['Savor', 'Pitch', 'Horizon', 'Atelier', 'Tinker', 'Vessel', 'Ritual', 'Dwell', 'Heritage', 'Fabric'];

//Change quantity variant. note: The product is required to exist in the shopping cart.
/*
  @quantity: int
  @variantId: string
*/

const removeCartDefault = (selector) => {
    const cartDefault = document.querySelector(selector);
    if (cartDefault) {
        cartDefault.remove();
    }
};

export const handleChangeQuantity = async (quantity, variantId) => {
    const formData = {
        id: String(variantId),
        quantity: quantity,
    };

    const url = '/cart/change.js';

    cartAPI(formData, url, 'POST').then((data) => {});
};
export const handleChangeNote = async (note) => {
    const formData = {
        note: '',
    };

    const url = '/cart/update.js';

    cartAPI(formData, url, 'POST').then((data) => {});
};

export const handleDeleteProduct = async (variantId) => {
    const formData = {
        id: String(variantId),
        quantity: 0,
    };

    const url = '/cart/change.js';

    cartAPI(formData, url, 'POST').then((data) => {});
};

export const handleChangeDiscountCode = async (discountCode) => {
    const formData = {
        discount: discountCode,
    };

    const url = '/cart/update.js';

    return await cartAPI(formData, url, 'POST');
};

export const handleAddReward = async (arrayReward) => {
    try {
        const formData = {
            items: [
                ...arrayReward.map((item) => {
                    return {
                        quantity: item.quantity,
                        id: item.id,
                        properties: {
                            app: 'snap-cart-drawer',
                            type: 'reward',
                        },
                    };
                }),
            ],
        };
        const url = '/cart/add.js';

        await cartAPI(formData, url, 'POST');
    } catch (err) {
        console.log(err.message);
    }
};

//Clear cart
export const clearCart = async () => {
    const url = '/cart/clear.js';

    try {
        await fetch(url, {
            method: 'POST',
        });
    } catch (error) {
        console.log('Loi clear Cart', error);
    }
};
// get cart information
export const getCartInformation = () => {
    const formData = {};
    const url = '/cart.js';

    cartAPI(formData, url, 'GET').then((data) => {
        return data;
    });
};
//get recommendation product
/*
@type= "Related" | "Complemantary"
@productIds = String[]
*/
export const getRecommendationProducts = async (type, productIds, hasLimit, limitAmount) => {
    const products = [];
    const ids = [];
    if (!productIds) {
        return products;
    }
    const promises = productIds.map(async (id) => {
        if (id == 'idDemo') return;
        if (hasLimit && products.length >= limitAmount) return;
        const intent = type === 'Related' ? 'related' : 'complementary';
        const url = `/recommendations/products.json?product_id=${id}&intent=${intent}`;
        const dataAPI = await cartAPI({}, url, 'GET');
        return dataAPI;
    });

    for (const promise of promises) {
        const data = await promise;
        if (data && data?.products && data.products.length > 0) {
            data.products.some((p) => {
                if (hasLimit && products.length >= limitAmount) return true;
                if (!ids.includes(p?.id)) {
                    products.push(p);
                    ids.push(p?.id);
                }
                return false;
            });
        }
    }

    return products;
};

// Update variant in Cart
/*
@variantInfo= {id: string, quantity: number} []
*/
export const UpdateVariantQuantity = async (variantInfo, id) => {
    try {
        const formData = {
            items: [],
        };
        variantInfo.some((v) => {
            const data = { ...v, properties: { _author: 'snap-cart-draw', _type: 'upsell' } };
            formData.items.push(data);
            return false;
        });
        const url = '/cart/add.js';

        await cartAPI(formData, url, 'POST').then((data) => {});
    } catch (error) {
        console.log('loi khi add upsell product', error);
    }
};
//api
export const cartAPI = async (formData, url, method) => {
    const options = {
        method: method,
        headers: {
            'Content-Type': 'application/json',
        },
    };

    if (method !== 'GET') {
        options.body = JSON.stringify(formData);
    }

    return fetch(url, options)
        .then((response) => {
            if (!response.ok) {
                throw new Error(`Error: ${response.status} ${response.statusText}`);
            }
            return response.json();
        })
        .catch((error) => {
            console.error('Error:', error);
            throw error;
        });
};

function EventInit() {
    (function () {
        if (!window || !window.Shopify) return;

        const CartEvents = {
            add: 'SCE:add',
            update: 'SCE:update',
            change: 'SCE:change',
            clear: 'SCE:clear',
            mutate: 'SCE:mutate',
        };

        const ShopifyCartURLs = [
            '/cart/add',
            '/cart/update',
            '/cart/change',
            '/cart/clear',
            '/cart/add.js',
            '/cart/update.js',
            '/cart/change.js',
            '/cart/clear.js',
        ];

        function isShopifyCartURL(url) {
            if (!url) return false;
            if (typeof url !== 'string') return false;
            if (url.includes('act=') && url.includes('timestamp')) return false;
            const pathWithQuery = url.split('/').pop();
            const path = pathWithQuery.split('?')[0];
            return ShopifyCartURLs.includes(`/cart/${path}`);
        }

        function updateType(url) {
            if (!url) return false;
            if (url.includes('cart/add')) {
                return 'add';
            } else if (url.includes('cart/update')) {
                return 'update';
            } else if (url.includes('cart/change')) {
                return 'change';
            } else if (url.includes('cart/clear')) {
                return 'clear';
            } else return false;
        }

        function dispatchEvent(url, detail) {
            if (typeof detail === 'string') {
                try {
                    detail = JSON.parse(detail);
                } catch {}
            }

            // window.dispatchEvent(new CustomEvent(CartEvents.mutate, { detail }));
            const type = updateType(url);
            switch (type) {
                case 'add':
                    window.dispatchEvent(new CustomEvent(CartEvents.add, { detail }));
                    if (Shopify.shop == 'tattoo-for-a-week.myshopify.com') {
                        disableDefaultCart('#cart-modal > div > div > div');
                        handleClickOnCartIcon(themeSelector['w4Default']?.cartIcon);
                    }
                    break;
                case 'update':
                    window.dispatchEvent(new CustomEvent(CartEvents.add, { detail }));
                    break;
                case 'change':
                    window.dispatchEvent(new CustomEvent(CartEvents.add, { detail }));
                    break;
                case 'clear':
                    window.dispatchEvent(new CustomEvent(CartEvents.clear, { detail }));
                    break;
                default:
                    break;
            }
        }

        function XHROverride() {
            if (!window.XMLHttpRequest) return;

            const originalOpen = window.XMLHttpRequest.prototype.open;
            const originalSend = window.XMLHttpRequest.prototype.send;

            window.XMLHttpRequest.prototype.open = function (method, url) {
                this._url = url; // Lưu URL request
                return originalOpen.apply(this, arguments);
            };

            window.XMLHttpRequest.prototype.send = function (body) {
                this._body = body; // Lưu payload để kiểm tra sau
                this.addEventListener('load', function () {
                    if (this._url.includes('/cart/update')) {
                        try {
                            const payload = this._body ? JSON.parse(this._body) : null;

                            // Chỉ dispatch nếu payload có key "updates"
                            if ((payload && payload.updates) || (payload && payload?.attributes?.snapCouponCart)) {
                                dispatchEvent(this._url, this.response);
                            }
                        } catch (error) {
                            console.error('Lỗi parse payload:', error);
                        }
                    } else if (isShopifyCartURL(this._url)) {
                        dispatchEvent(this._url, this.response);
                    }
                });

                return originalSend.apply(this, arguments);
            };
        }

        function fetchOverride() {
            if (!window.fetch || typeof window.fetch !== 'function') return;
            const originalFetch = window.fetch;
            window.fetch = function () {
                const url = arguments[0];
                const options = arguments[1];
                const response = originalFetch.apply(this, arguments);

                // Kiểm tra nếu là URL cart của Shopify
                if (isShopifyCartURL(url)) {
                    response.then((res) => {
                        // Kiểm tra nếu đây là yêu cầu update
                        if (url.toString().includes('/cart/update')) {
                            // Kiểm tra body của request (nếu có)
                            if (options && options.body) {
                                try {
                                    const payload = JSON.parse(options.body);
                                    // Chỉ dispatch nếu payload có key "updates"
                                    if ((payload && payload.updates) || (payload && payload?.attributes?.snapCouponCart)) {
                                        res.clone()
                                            .json()
                                            .then((data) => dispatchEvent(res.url, data));
                                    }
                                } catch (error) {
                                    console.error('Lỗi parse payload:', error);
                                }
                            }
                        } else {
                            // Với các URL giỏ hàng Shopify khác, xử lý như cũ
                            res.clone()
                                .json()
                                .then((data) => dispatchEvent(res.url, data));
                        }
                    });
                }

                return response;
            };
        }

        fetchOverride();
        XHROverride();
    })();
}

// open Cart Drawer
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

const ClickOnOverlay = (selector) => {
    const overlayDiv = document.querySelectorAll(selector);
    if (overlayDiv) {
        overlayDiv.forEach((ovl) => ovl.click());
    }
};
// close Cart Drawer
export const closeCartDrawer = () => {
    const cartDrawerBackground = document.getElementById('wizz4-cart-drawer-background');
    const cartDrawer = document.getElementById('wizz4-cart-drawer');
    if (cartDrawer && cartDrawerBackground && cartDrawer.className.includes('visible')) {
        document.body.classList.remove('no-scroll');
        cartDrawerBackground.classList.remove('wizz4-visible');
        cartDrawer.classList.remove('wizz4-visible');
    }

    //click overlay
    const schema_theme = Shopify.theme.schema_name;

    if (schema_theme in themeSelector) {
        // special case
        if (schema_theme === 'Atlantic') {
            const overlayDiv = document.querySelectorAll('.sidebar-drawer-container');
            if (overlayDiv) {
                overlayDiv.forEach((ovl) => ovl.setAttribute('data-sidebar-drawer-animation-state', 'close'));
            }
        }
        if (schema_theme == 'Lushy') {
            return;
        }
        if (themeSelector[schema_theme]?.overlay) ClickOnOverlay(themeSelector[schema_theme]?.overlay);

        // special case
        switch (schema_theme) {
            default:
                break;
        }
    } else {
        if (themeSelector['w4Default']?.overlay) ClickOnOverlay(themeSelector['w4Default']?.overlay);
        if (Shopify.shop == 'tattoo-for-a-week.myshopify.com') {
            ClickOnOverlay('#cart-modal > div > div > div > div > button');
        }
        if (Shopify.shop == 'ycvpgv-cr.myshopify.com') {
            const closeButton = document.querySelector('.drawer__close');
            if (closeButton) {
                closeButton.click();
            }
        }
    }
};
const myEvent = new CustomEvent('opencart', {
    detail: { message: 'Xin chào từ custom event!' },
});

export const handleClickOnCartIcon = (cartIconSelector) => {
    // open cart when click on cart btn
    const cartA = document.querySelectorAll(cartIconSelector);
    if (cartA) {
        cartA.forEach((item) => {
            item.addEventListener(
                'click',
                (e) => {
                    if (item?.id != 'w4-cart-a') {
                        e.preventDefault();
                        e.stopImmediatePropagation();
                        document.dispatchEvent(myEvent);
                        openCartDrawer();
                    }
                },
                true,
            );
        });
    }
};

const handleCloseCartDrawer = () => {
    // event close drawer
    const closeButton = document.getElementById('wizz4-close-btn');
    if (closeButton) {
        closeButton.addEventListener('click', closeCartDrawer);
    }
    // end event close drawer

    // Close the cart drawer when clicking outside the drawer
    document.addEventListener('click', (event) => {
        const cartDrawer = document.getElementById('wizz4-cart-drawer-background');
        if (cartDrawer && cartDrawer.contains(event.target)) {
            closeCartDrawer();
        }
    });
};

export const disableDefaultCart = (drawerSelector) => {
    const drawerDiv = document.querySelectorAll(drawerSelector);
    if (drawerDiv) {
        drawerDiv.forEach((d) => {
            d.style.display = 'none';
            d.style.visibility = 'hidden';
        });
    }
};

export const handleClickAddToCart = () => {
    const schema_theme = Shopify.theme.schema_name;

  
    const themeUsingDialogTag = ['Impulse', ...themeDefaultV2];

    const keys = Object.keys(themeSelector);

    if (keys.includes(schema_theme)) {
        if (themeSelector[schema_theme]?.cartNoti) disableDefaultCart(themeSelector[schema_theme]?.cartNoti);
        if (themeSelector[schema_theme]?.cartdefault) {
            if (themeUsingDialogTag.includes(schema_theme)) {
                removeCartDefault(themeSelector[schema_theme]?.cartdefault);
            } else {
                disableDefaultCart(themeSelector[schema_theme]?.cartdefault);
                if (schema_theme == 'Lushy') {
                    disableDefaultCart(themeSelector[schema_theme]?.overlay);
                }
            }
        }
        if (themeSelector[schema_theme]?.cartIcon) handleClickOnCartIcon(themeSelector[schema_theme]?.cartIcon);
    } else if (themeDefaultV2.includes(schema_theme)) {
        if (themeSelector['w4DefaultV2']?.cartNoti) disableDefaultCart(themeSelector['w4DefaultV2']?.cartNoti);
        if (themeSelector['w4DefaultV2']?.cartdefault) {
            if (themeUsingDialogTag.includes(schema_theme)) {
                removeCartDefault(themeSelector['w4DefaultV2']?.cartdefault);
            } else {
                disableDefaultCart(themeSelector['w4DefaultV2']?.cartdefault);
            }
        }
        if (themeSelector['w4DefaultV2']?.cartIcon) handleClickOnCartIcon(themeSelector['w4DefaultV2']?.cartIcon);
    } else {
        if (themeSelector['w4Default']?.cartNoti) disableDefaultCart(themeSelector['w4Default']?.cartNoti);
        disableDefaultCart(themeSelector['w4Default']?.cartdefault);
        handleClickOnCartIcon(themeSelector['w4Default']?.cartIcon);
        if (Shopify.shop == 'tattoo-for-a-week.myshopify.com') {
            disableDefaultCart('#cart-modal > div > div > div');
            handleClickOnCartIcon(themeSelector['w4Default']?.cartIcon);
        }
    }
};

export const handleClickAddToCartWhenIsCartPage = () => {
    const schema_theme = Shopify.theme.schema_name;
    const keys = Object.keys(themeSelector);
    if (keys.includes(schema_theme)) {
        if (schema_theme == 'Craft') {
            const atcButton = document.querySelector(themeSelector['Craft']?.atcButton);
            const productForm = document.querySelector(themeSelector['Craft']?.productForm);

            if (atcButton && productForm) {
                const formSubit = productForm.querySelector("form[action='/cart/add']");
                if (formSubit) {
                    atcButton.addEventListener('click', (e) => {
                        e.preventDefault();
                        e.stopImmediatePropagation();
                        openCartDrawer();
                        // eslint-disable-next-line no-undef
                        const config = fetchConfig('javascript');
                        config.headers['X-Requested-With'] = 'XMLHttpRequest';
                        delete config.headers['Content-Type'];
                        const formData = new FormData(formSubit);
                        config.body = formData;

                        fetch(`${window.routes.cart_add_url}`, config)
                            .then((response) => response.json())
                            .then((response) => {
                                if (response.status == 200) {
                                    return;
                                } else {
                                    const eventError = new CustomEvent('atc-error', {
                                        detail: { message: response.description },
                                    });
                                    document.dispatchEvent(eventError);
                                    return;
                                }
                            })
                            .catch((e) => {
                                console.error(e);
                            });
                    });
                }
            }
            return;
        }
        return;
    } else if (themeDefaultV2.includes(schema_theme)) {
        if (themeSelector['w4DefaultV2']?.atcButton && themeSelector['w4DefaultV2']?.productForm) {
            const productForm = document.querySelectorAll(themeSelector['w4DefaultV2']?.productForm);

            if (productForm) {
                productForm.forEach((form) => {
                    const formSubit = form.querySelector("form[action='/cart/add']");
                    if (formSubit) {
                        const atcButton = form.querySelector(themeSelector['w4DefaultV2']?.atcButton);
                        atcButton.addEventListener('click', (e) => {
                            e.preventDefault();
                            e.stopImmediatePropagation();
                            openCartDrawer();

                            if (atcButton.getAttribute('aria-disabled') === 'true') return;
                            // eslint-disable-next-line no-undef
                            const config = {
                                method: 'POST',
                                headers: {
                                    'X-Requested-With': 'XMLHttpRequest',
                                    Accept: 'application/json',
                                },
                            };
                            const formData = new FormData(formSubit);
                            config.body = formData;

                            fetch(`/cart/add`, config)
                                .then((response) => response.json())
                                .then((response) => {
                                    if (response.status == 200) {
                                        return;
                                    } else {
                                        const eventError = new CustomEvent('atc-error', {
                                            detail: { message: response.description },
                                        });
                                        document.dispatchEvent(eventError);
                                        return;
                                    }
                                })
                                .catch((e) => {
                                    console.error(e);
                                });
                        });
                    }
                });
            }
        }
    } else {
        if (themeSelector['w4Default']?.atcButton && themeSelector['w4Default']?.productForm) {
            const atcButton = document.querySelector(themeSelector['w4Default']?.atcButton);
            const productForm = document.querySelector(themeSelector['w4Default']?.productForm);

            if (atcButton && productForm) {
                const formSubit = productForm.querySelector("form[action='/cart/add']");
                if (formSubit) {
                    atcButton.addEventListener('click', (e) => {
                        e.preventDefault();
                        e.stopImmediatePropagation();
                        openCartDrawer();

                        if (atcButton.getAttribute('aria-disabled') === 'true') return;
                        // eslint-disable-next-line no-undef
                        const config = fetchConfig('javascript');
                        config.headers['X-Requested-With'] = 'XMLHttpRequest';
                        delete config.headers['Content-Type'];
                        const formData = new FormData(formSubit);
                        config.body = formData;

                        fetch(`${window.routes.cart_add_url}`, config)
                            .then((response) => response.json())
                            .then((response) => {
                                if (response.status == 200) {
                                    return;
                                } else {
                                    const eventError = new CustomEvent('atc-error', {
                                        detail: { message: response.description },
                                    });
                                    document.dispatchEvent(eventError);
                                    return;
                                }
                            })
                            .catch((e) => {
                                console.error(e);
                            });
                    });
                }
            }
        }
    }
};

/* =================================MAIN======================================= */

if (Window.snapCart.cartConfig.isActive) {
    EventInit();
    handleClickAddToCart();
    handleCloseCartDrawer();
    if (Window.snapCart.settings.cart_type === 'page') handleClickAddToCartWhenIsCartPage();
}

import React, { useContext, useEffect, useState } from 'react'
import { cartContext } from '../ContextAPI/Context'
import { toast } from 'react-toastify';
import { getDatabase, ref, set } from "firebase/database";
import app from '../config/firebase';

export default function ViewCart() {

    const { cartItems, setCartItems } = useContext(cartContext);
    const [cartTotal, setCartTotal] = useState(0);

    useEffect(() => {
        var sum = 0;
        cartItems?.forEach((v) => {
            sum += v?.discount_price * v?.quantity;
        });
        setCartTotal(sum);
    }, [cartItems])

    const deleteProduct = (product_id) => {
        var userId = localStorage.getItem('uid');
        if (confirm('Are you sure you want to delete this item ?')) {
            const finalData = cartItems?.filter((v) => {
                if (product_id != v?.id) {
                    return v;
                }
            });
            setCartItems([...finalData]);
            localStorage.setItem('cartItems', JSON.stringify(finalData));

            if (userId) {
                const db = getDatabase(app);
                set(ref(db, 'user_carts/' + userId), finalData);
            }
        }
    }

    const updateCart = (id, qty, type) => {
        console.log('updatecart', id, qty, type);
        var userId = localStorage.getItem('uid');
        if (type == 'plus') {
            if (qty < 15) {
                var finalData = cartItems?.map((v) => {
                    if (id == v?.id) {
                        v.quantity++;
                        toast.success('Update Cart Successfully !');
                        return v;
                    } else {
                        return v;
                    }
                })
                var finalData = [...finalData];
                setCartItems(finalData);
                localStorage.setItem('cartItems', JSON.stringify(finalData));

                if (userId) {
                    const db = getDatabase(app);
                    set(ref(db, 'user_carts/' + userId), finalData);
                }
            } else {
                toast.error('maximum quantity reached !')
            }
        }
        else {
            if (qty > 1) {
                var finalData = cartItems?.map((v) => {
                    if (id == v?.id) {
                        v.quantity--;
                        toast.success('Update Cart Successfully !');
                        return v;
                    } else {
                        return v;
                    }
                })
            }
            var finalData = [...finalData];
            setCartItems(finalData);
            localStorage.setItem('cartItems', JSON.stringify(finalData));

            if (userId) {
                const db = getDatabase(app);
                set(ref(db, 'user_carts/' + userId), finalData);
            }
        }
    }

    return (
        <>
            <div className='container-fluid'>
                <div class="container py-3">
                    <h3>Shopping Cart</h3>
                    {
                        cartItems.length>0?
                        <div class="row">
                        <div class="col-12 col-sm-12 col-md-12 col-lg-8">
                            {/* <!-- single cart item  --> */}
                            <hr />
                            {
                                cartItems?.map((v, i) => {
                                    return (
                                        <>
                                            <div class="cart-item py-2">
                                                <div class="row">
                                                    <div class="col-12 col-sm-12 col-md-6 col-lg-6">
                                                        <div class="d-flex mb-3">
                                                            <img
                                                                class="cart-image d-block"
                                                                src={v?.image}
                                                                alt=""
                                                            />
                                                            <div class="mx-3">
                                                                <h5>{v?.name}</h5>
                                                                <p className='text-decoration-line-through'>Rs. {parseInt(v?.price)}</p>
                                                                <h5>Rs.{parseInt(v?.discount_price)}</h5>
                                                            </div>
                                                            <div className="ms-auto text-end p-3">
                                                                <strong className="fw-normal">
                                                                    Rs {parseInt(v?.quantity * v?.discount_price)}
                                                                </strong>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div class="col-12 col-sm-12 col-md-6 col-lg-6">
                                                        <div className="d-flex justify-content-end align-items-center gap-2 me-3">
                                                            {/* <select className="form-select w-auto">
                                                                <option value="1" selected={v?.quantity == 1}>1</option>
                                                                <option value="2" selected={v?.quantity == 2}>2</option>
                                                                <option value="3" selected={v?.quantity == 3}>3</option>
                                                                <option value="4" selected={v?.quantity == 4}>4</option>
                                                                <option value="5" selected={v?.quantity == 5}>5</option>
                                                                <option value="6" selected={v?.quantity == 6}>6</option>
                                                                <option value="7" selected={v?.quantity == 7}>7</option>
                                                                <option value="8" selected={v?.quantity == 8}>8</option>
                                                                <option value="9" selected={v?.quantity == 9}>9</option>
                                                                <option value="10" selected={v?.quantity == 10}>10</option>
                                                            </select> */}
                                                            {/* <div> */}
                                                            <button onClick={() => updateCart(v?.id, v?.quantity, 'plus')}>+</button>
                                                            <button>{v?.quantity}</button>
                                                            <button onClick={() => updateCart(v?.id, v?.quantity, 'minus')}>-</button>
                                                            {/* </div> */}
                                                            <button
                                                                type="button"
                                                                className="btn-close"
                                                                aria-label="Close"
                                                                onClick={() => deleteProduct(v?.id)}
                                                            ></button>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <hr />
                                        </>
                                    )
                                })
                            }
                            {/* <!-- ./ single cart item end  --> */}
                        </div>
                        <div class="col-12 col-sm-12 col-md-8 col-lg-4">
                            <div class="bg-light rounded-3 p-4 sticky-top">
                                <h6 class="mb-4">Order Summary</h6>
                                <div class="d-flex justify-content-between align-items-center">
                                    <div>Subtotal</div>
                                    <div><strong>Rs. {parseInt(cartTotal)}</strong></div>
                                </div>
                                <hr />
                                <div class="d-flex justify-content-between align-items-center">
                                    <div>Delivery Charge</div>
                                    <div><strong>Rs. 100</strong></div>
                                </div>
                                <hr />
                                <div class="d-flex justify-content-between align-items-center">
                                    <div>Total</div>
                                    <div><strong>Rs.{parseInt(cartTotal) + 100}</strong></div>
                                </div>
                                <button class="btn btn-primary w-100 mt-4">Checkout</button>
                            </div>
                        </div>
                    </div>
                        :<>
                        <div>
                            <h4>No Data Found !</h4>
                        </div>
                        </>
                    }
                    
                </div>
            </div>
        </>
    )
}

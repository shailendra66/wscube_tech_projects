import React, { useEffect, useState } from 'react';
import {
    getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword,
    signInWithPopup, GoogleAuthProvider
} from "firebase/auth";
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { getDatabase, ref, set, onValue } from "firebase/database";
import app from '../config/firebase';

export default function LoginRegister() {

    var navigate = useNavigate();
    const [registerBtn, setRegisterBtn] = useState('Register');
    const [loginBtn, setLoginBtn] = useState('Login');
    const [googleLoginButton, setGoogleLoginButton] = useState('Login With Google');

    useEffect(() => {
        var userId = localStorage.getItem('uid');
        if (userId) {
            navigate('/');
        }
    }, [])

    const login = (event) => {
        event.preventDefault();
        setLoginBtn('Loading....');
        const auth = getAuth();
        const email = event.target.email.value;
        const password = event.target.password.value;
        signInWithEmailAndPassword(auth, email, password)
            .then((userCredential) => {
                // Signed in 
                const user = userCredential.user;
                console.log('userdata',user,user?.uid);
                // return;
                // ...
                localStorage.setItem('uid', user?.uid);
                toast.success('User login successfully !');

                const db = getDatabase(app);
                const getUserCarts = ref(db, 'user_carts/' + user?.uid);
                console.log('getUserCarts',getUserCarts)
                onValue(getUserCarts, (cart) => {
                    const data = cart.val();
                    localStorage.setItem('cartItems',JSON.stringify(data));
                    console.log(cart,'data',data)
                });
                // const cartData=JSON.parse(localStorage.getItem('cartItems'));
                // const db = getDatabase(app);
                // set(ref(db, 'user_carts/' + user?.uid), cartData);

                navigate('/');
            })
            .catch((error) => {
                const errorCode = error.code;
                const errorMessage = error.message;
                toast.error(errorMessage);
                setLoginBtn('Login');
            });
    }

    const register = (event) => {
        event.preventDefault();
        setRegisterBtn('Loading....');
        const auth = getAuth();
        const email = event.target.email.value;
        const password = event.target.password.value;
        createUserWithEmailAndPassword(auth, email, password)
            .then((userCredential) => {
                // Signed up 
                const user = userCredential.user;
                // ...
                console.log(user);
                localStorage.setItem('uid', user?.uid);
                toast.success('User register successfully !')


                const db = getDatabase(app);
                const getUserCarts = ref(db, 'user_carts/' + user?.uid);
                console.log('getUserCarts',getUserCarts)
                onValue(getUserCarts, (cart) => {
                    const data = cart.val();
                    localStorage.setItem('cartItems',JSON.stringify(data));
                    console.log(cart,'data',data)
                });

                // const cartData = JSON.parse(localStorage.getItem('cartItems'));
                // const db = getDatabase(app);
                // set(ref(db, 'user_carts/' + user?.uid), cartData);

                navigate('/');
            })
            .catch((error) => {
                const errorCode = error.code;
                const errorMessage = error.message;
                // ..
                toast.error(errorMessage);
                setRegisterBtn('Register');
            });
    }

    const googleLogin = () => {
        setGoogleLoginButton('Loading....');
        const auth = getAuth();
        const provider = new GoogleAuthProvider();
        signInWithPopup(auth, provider)
            .then((result) => {
                // This gives you a Google Access Token. You can use it to access the Google API.
                const credential = GoogleAuthProvider.credentialFromResult(result);
                const token = credential.accessToken;
                // The signed-in user info.
                const user = result.user;
                // IdP data available using getAdditionalUserInfo(result)
                // ...
                console.log('googlelogin', user);
                localStorage.setItem('uid', user?.uid);
                toast.success('User login successfully !')


                const db = getDatabase(app);
                const getUserCarts = ref(db, 'user_carts/' + user?.uid);
                console.log('getUserCarts',getUserCarts)
                onValue(getUserCarts, (cart) => {
                    const data = cart.val();
                    localStorage.setItem('cartItems',JSON.stringify(data));
                    console.log(cart,'data',data)
                });

                // const cartData = JSON.parse(localStorage.getItem('cartItems'));
                // const db = getDatabase(app);
                // set(ref(db, 'user_carts/' + user?.uid), cartData);

                navigate('/');
            }).catch((error) => {
                // Handle Errors here.
                const errorCode = error.code;
                const errorMessage = error.message;
                toast.error(errorMessage);
                setGoogleLoginButton('Login With Google');
                // The email of the user's account used.
                const email = error.customData.email;
                // The AuthCredential type that was used.
                const credential = GoogleAuthProvider.credentialFromError(error);
                // ...
            });
    }

    return (
        <>
            <div className='container-fluid mt-5'>
                <div className='container'>
                    <div className='row'>
                        <div className='col-md-6'>
                            <h2>User Login</h2>
                            <form onSubmit={login}>
                                <div class="mb-3">
                                    <label for="exampleInputEmail1" class="form-label">Email address</label>
                                    <input type="email" name='email' class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" />
                                </div>
                                <div class="mb-3">
                                    <label for="exampleInputPassword1" class="form-label">Password</label>
                                    <input type="password" name='password' class="form-control" id="exampleInputPassword1" />
                                </div>
                                <button type="submit" class="btn btn-primary">{loginBtn}</button>
                            </form>
                            <button type="button" onClick={googleLogin} class="btn btn-primary mt-3">{googleLoginButton}</button>
                        </div>
                        <div className='col-md-6'>
                            <h2>User Register</h2>
                            <form onSubmit={register}>
                                <div class="mb-3">
                                    <label for="exampleInputEmail1" class="form-label">Email address</label>
                                    <input type="email" name='email' class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" />
                                </div>
                                <div class="mb-3">
                                    <label for="exampleInputPassword1" class="form-label">Password</label>
                                    <input type="password" name='password' class="form-control" id="exampleInputPassword1" />
                                </div>
                                <button type="submit" class="btn btn-primary">{registerBtn}</button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

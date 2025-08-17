import { signInWithPopup } from "firebase/auth";
import React from "react";
import { auth, provider } from "../firebase"; // Firebaseからauthとproviderをインポート
import { useNavigate } from "react-router-dom"; // useNavigateをインポート

const Login = ({ setIsAuth }) => {
  const navigate = useNavigate(); // useNavigateフックを使用してnavigate関数を取得

  const loginInWithGoogle = () => {
    // Sign in with a popup using the Google provider
    signInWithPopup(auth, provider).then((result) => {
      localStorage.setItem("isAuth", true); // ローカルストレージに認証状態を保存
      setIsAuth(true); // 認証に成功したらisAuthをtrueに設定
      navigate("/"); // 認証後にホームページにリダイレクト
    });
  };
  return (
    <div>
      <p>ログインして始める</p>
      <button onClick={loginInWithGoogle}>Googleでログイン</button>
    </div>
  );
};

export default Login;

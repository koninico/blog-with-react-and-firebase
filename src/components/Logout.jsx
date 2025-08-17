import { signOut } from "firebase/auth";
import React from "react";
import { auth } from "../firebase"; // Firebaseからauthをインポート
import { useNavigate } from "react-router-dom"; // useNavigateをインポート

const Logout = ({ setIsAuth }) => {
  const navigate = useNavigate(); // useNavigateフックを使用してnavigate関数を取得

  const logout = () => {
    // Sign out the user
    signOut(auth).then(() => {
      localStorage.clear(); // ローカルストレージから認証状態を削除
      setIsAuth(false); // 認証状態をfalseに設定
      navigate("/login"); // ログアウト後にログインページにリダイレクト
    });
  };

  return (
    <div>
      <p>ログアウトする</p>
      <button onClick={logout}>ログアウト</button>
    </div>
  );
};

export default Logout;

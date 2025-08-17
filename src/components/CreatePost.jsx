import React, { useEffect, useState } from "react";
import "./CreatePost.css"; // Assuming you have a CSS file for styling
import { addDoc, collection } from "firebase/firestore";
//{}があると名前付インポートになる。addDocでないと使えない。{}がない場合はデフォルトインポートになる
import { db, auth } from "../firebase"; // Firebaseからdbをインポート
import { useNavigate } from "react-router-dom"; // useNavigateをインポート

const CreatePost = ({ isAuth }) => {
  const [title, setTitle] = useState("");
  const [postText, setPostText] = useState("");
  const navigate = useNavigate(); // useNavigateフックを使用

  const createPost = async () => {
    await addDoc(collection(db, "posts"), {
      title: title,
      postText: postText,
      author: {
        username: auth.currentUser.displayName, //firebaseの認証情報からユーザー名を取得
        id: auth.currentUser.uid, // firebaseの認証情報からユーザーIDを取得
      },
    });
    navigate("/"); // 投稿後にホームページにリダイレクト
    setTitle(""); // 投稿後にタイトルをクリア
    setPostText(""); // 投稿後に投稿内容をクリア
  };

  useEffect(() => {
    // 認証状態を確認
    if (!isAuth) {
      navigate("/login"); // 認証されていない場合はログインページにリダイレクト
    }
  }, []);

  return (
    <div className="createPostPage">
      <div className="postContainer">
        <h1>記事を投稿する</h1>
        <div className="inputPost">
          <div>タイトル</div>
          <input
            type="text"
            placeholder="タイトルを入力"
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>
        <div className="inputPost">
          <div>投稿</div>
          <textarea
            placeholder="投稿内容を入力"
            onChange={(e) => setPostText(e.target.value)}
          />
        </div>
        <button className="postBtn" onClick={createPost}>
          投稿する
        </button>
      </div>
    </div>
  );
};

export default CreatePost;

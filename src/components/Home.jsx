import React, { useEffect, useState } from "react";
import "./Home.css"; // Assuming you have a CSS file for styling
import { getDocs, collection, doc, deleteDoc } from "firebase/firestore";
import { db, auth } from "../firebase"; //Firebaseからdbとauthをインポート

const Home = () => {
  const [postList, setPostList] = useState([]); // 投稿リストを管理するステート

  useEffect(() => {
    //リロード時に実行される
    // Firebaseからデータを取得する関数
    const getPosts = async () => {
      //asyncを作る時はもう一度関数を使う必要がある。
      const data = await getDocs(collection(db, "posts")); // "posts"コレクションからドキュメントを取得
      // console.log(data);
      // console.log(data.docs);
      // console.log(data.docs.map(doc => ({...doc.data(),id: doc.id}))); // 各ドキュメントのデータを取得し、idを追加
      setPostList(data.docs.map((doc) => ({ ...doc.data(), id: doc.id }))); // ステートに投稿リストを設定
      // doc.data()はドキュメントのデータを取得し、id:
    };
    getPosts();
  }, []);

  const handleDelete = async (id) => {
    await deleteDoc(doc(db, "posts", id)); // ドキュメントを削除

    // deleteDocはFirebaseのAPIで、ドキュメントを削除するため
    // docはドキュメントを参照するための関数
    // dbはFirestoreのデータベースインスタンス
    // "posts"はコレクション名、idは削除するドキュメントのID(post.id)
    window.location.href = "/"; // 削除後にホームページにリダイレクト
  };

  return (
    <div className="homePage">
      {postList.map((post) => {
        return (
          <div className="postContents" key={post.id}>
            <div className="postHeader">
              <h1>{post.title}</h1>
            </div>
            <div className="postTextContainer">
              <p>{post.postText}</p>
            </div>
            <div className="nameAndDeleteButton">
              <h3>@{post.author.username}</h3>
              {post.author.id === auth.currentUser?.uid && ( // 現在のユーザーが投稿の作者である場合にのみ削除ボタンを表示
                <button onClick={() => handleDelete(post.id)}>削除</button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Home;

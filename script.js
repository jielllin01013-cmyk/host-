const firebaseConfig = {
  apiKey: "你的API金鑰",
  authDomain: "你的專案ID.firebaseapp.com",
  databaseURL: "https://你的專案ID-default-rtdb.firebaseio.com",
  projectId: "你的專案ID",
  storageBucket: "你的專案ID.appspot.com",
  messagingSenderId: "你的SenderID",
  appId: "你的AppID"
};
firebase.initializeApp(firebaseConfig);
const db = firebase.database();

const ordersDiv = document.getElementById("orders");

db.ref("orders").on("value", snapshot => {
  ordersDiv.innerHTML = "";
  snapshot.forEach(child => {
    const order = child.val();
    const key = child.key;
    const div = document.createElement("div");
    div.style.border = "1px solid #ccc";
    div.style.margin = "10px";
    div.style.padding = "10px";
    div.innerHTML = `
      <p>時間：${order.time}</p>
      <p>餐點：${order.items.join(", ")}</p>
      <p>總金額：${order.total} 元</p>
      <p>狀態：<span id="status-${key}">${order.status}</span></p>
      <button onclick="finishOrder('${key}')">✅ 完成此餐點</button>
    `;
    ordersDiv.appendChild(div);
  });
});

function finishOrder(orderId){
  db.ref("orders/"+orderId+"/status").set("已完成");
}

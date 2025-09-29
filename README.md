# ✈️ FlightRadar Clone

Gerçek zamanlı uçuş verilerini görüntülemeyi sağlayan bir **FlightRadar uygulaması**.  
Uygulama, [Flight Radar API (RapidAPI)](https://rapidapi.com/apidojo/api/flight-radar1) üzerinden alınan uçuş bilgilerini listeleyip **harita üzerinde konumlandırır**.  
Canlı WebSocket desteği olmadığı için uçuş verileri **`setInterval`** yöntemiyle belirli aralıklarla güncellenmektedir.

---

## 🎥 Demo

![Demo](./public/FlightRadar.gif)

---

## ⚡ Özellikler

- 🌍 **Leaflet Haritası** üzerinde uçuşların gösterimi
- 🔄 **Otomatik veri yenileme** (setInterval ile periyodik istekler)
- 📑 **Sayfalama (Pagination)** desteği
- 🔍 Uçuş detaylarını listeleme
- 🎨 Modern ve responsive arayüz (Bootstrap + React)
- 📦 Redux Toolkit ile **global state management**

---

## 🛠️ Kullanılan Teknolojiler

- [React Router DOM](https://reactrouter.com/) – Sayfa yönlendirmeleri
- [Redux Toolkit & React-Redux](https://redux-toolkit.js.org/) – State yönetimi
- [Axios](https://axios-http.com/) – API istekleri
- [Leaflet & React-Leaflet](https://leafletjs.com/) – Harita üzerinde uçuş konumlandırma
- [React Paginate](https://www.npmjs.com/package/react-paginate) – Sayfalama
- [Bootstrap](https://getbootstrap.com/) – UI düzeni ve stiller
- [@splidejs/react-splide](https://splidejs.com/) – Slider entegrasyonu
- [Flight Radar API (RapidAPI)](https://rapidapi.com/apidojo/api/flight-radar1) – Uçuş verileri

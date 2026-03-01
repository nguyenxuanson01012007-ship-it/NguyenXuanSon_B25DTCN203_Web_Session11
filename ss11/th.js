let products = [
  {
    id: "P01",
    name: "Laptop MacBook Pro M3",
    price: 2000,
    category: "laptop",
    inStock: true,
  },
  {
    id: "P02",
    name: "chuột không dây Logitech",
    price: 45,
    category: "phụ kiện",
    inStock: true,
  },
  {
    id: "P03",
    name: "bàn phím cơ Keychron",
    price: 95,
    category: "phụ kiện",
    inStock: false,
  },
  {
    id: "P04",
    name: "màn hình Dell UltraSharp",
    price: 450,
    category: "màn hình",
    inStock: true,
  },
  {
    id: "P05",
    name: "Tai nghe Sony Wh-1000XM5",
    price: 350,
    category: "phụ kiện",
    inStock: true,
  },
];
const findProduct = (products, findId) => {
  let searchProduct = products.find((product) => product.id === findId);
  console.log(searchProduct === undefined ? "Không tìm thấy" : searchProduct);
};
findProduct(products, "P03");

const validProduct = (products) =>
  products.every((product) => product.price > 0)
    ? "Dữ liệu bảng giá hơp lệ"
    : "Phát hiện sản phẩm không hợp lệ";
validProduct(products);

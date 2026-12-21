let giohang = [];
    let tour = [
    { ten: "Tour Hạ Long 2N1Đ", gia: 2990000},
    { ten: "Tour Hội An 3N2Đ", gia: 4290000},
    {ten: "Tour Sa Pa 3N2Đ", gia: 4990000}
];
// tạo giỏ hàng
function taogiohang() {

    let cartContent = document.getElementById("cartContent");

    let tieude = document.createElement("h3");
    tieude.innerText = "Giỏ đặt tour của bạn";

    let bang = document.createElement("table");
    bang.className = "table table-bordered";

    let hang = document.createElement("tr");

    let danhSachCot = ["Tên tour", "Đơn giá", "Số khách", "Thành tiền"];

    for (let tenCot of danhSachCot) {
        let cot = document.createElement("th");
        cot.innerText = tenCot;
        hang.appendChild(cot);
    }

    let tbody = document.createElement("tbody");
    tbody.id = "cartItems";

    bang.appendChild(hang);
    bang.appendChild(tbody);

    let tongTien = document.createElement("h5");
    tongTien.id = "cartTotal";
    tongTien.innerText = "Tổng tiền: 0 đ";
    tongTien.className="mt-4";

    cartContent.appendChild(tieude);
    cartContent.appendChild(bang);
    let nutXoa = document.createElement("button");
    nutXoa.innerText = "Xóa giỏ hàng";
    nutXoa.className = "btn btn-primary";
    nutXoa.onclick = xoaGioHang;

    cartContent.appendChild(nutXoa);
    cartContent.appendChild(tongTien);
}

taogiohang();
// thêm vào giỏ
function themVaoGio(viTri) {

    let sanpham = giohang.find(function(item) {
        return item.ten == tour[viTri - 1].ten;
    });

    if (sanpham) {
        sanpham.soLuong++;
    } else {
        giohang.push({
            ten: tour[viTri - 1].ten,
            gia: tour[viTri - 1].gia,
            soLuong: 1
        });
    }

    capNhatGioHang();
}
// cập nhật lại
function capNhatGioHang() {

    let tbody = document.getElementById("cartItems");
    tbody.innerHTML = "";

    let tongTien = 0;
    let soKhach = 0;

    for (let item of giohang) {

        let hang = document.createElement("tr");

        let ten = document.createElement("td");
        ten.innerText = item.ten;

        let gia = document.createElement("td");
        gia.innerText = item.gia.toLocaleString("vi-VN") + " đ";

        let soluong = document.createElement("td");
        soluong.innerText = item.soLuong;

        let thanhtien = document.createElement("td");
        thanhtien.innerText = (item.gia * item.soLuong).toLocaleString("vi-VN") + " đ";

        hang.appendChild(ten);
        hang.appendChild(gia);
        hang.appendChild(soluong);
        hang.appendChild(thanhtien);

        tbody.appendChild(hang);

        tongTien += item.gia * item.soLuong;
        soKhach += item.soLuong;
    }

    document.getElementById("cartTotal").innerText =
        "Tổng tiền: " + tongTien.toLocaleString("vi-VN") + " đ";

    document.getElementById("cartCount").innerText = soKhach;
}
function xoaGioHang() {

    giohang = [];

    capNhatGioHang();

}
// đặt tour
document.getElementById("Form").onsubmit = function(event) {

    event.preventDefault();

    let hoten = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let sdt = document.getElementById("phone").value;

    if (giohang.length == 0) {
        alert("Bạn chưa chọn tour!");
    }
    else if (hoten == "" || email == "" || sdt == "") {
        alert("Vui lòng nhập đầy đủ thông tin!");
    }
    else {
        alert("Đặt tour thành công!");
        giohang = [];
        capNhatGioHang();
        document.getElementById("Form").reset();
    }
};
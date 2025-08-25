import { Component } from "react";
import { Button, Input, Select, Space, Table, Tag } from "antd";

const { Option } = Select;

const data = [
  {
    key: "1",
    stt: 1,
    maSV: "SV001",
    tenSV: "Nguyễn Văn A",
    ngaySinh: "21/12/2023",
    email: "nva@gmail.com",
    trangThai: "Đang hoạt động",
  },
  {
    key: "2",
    stt: 2,
    maSV: "SV002",
    tenSV: "Nguyễn Thị B",
    ngaySinh: "21/11/2022",
    email: "ntb@gmail.com",
    trangThai: "Ngừng hoạt động",
  },
];

const columns = [
  { title: "STT", dataIndex: "stt", key: "stt" },
  { title: "Mã sinh viên", dataIndex: "maSV", key: "maSV" },
  { title: "Tên sinh viên", dataIndex: "tenSV", key: "tenSV" },
  { title: "Ngày sinh", dataIndex: "ngaySinh", key: "ngaySinh" },
  { title: "Email", dataIndex: "email", key: "email" },
  {
    title: "Trạng thái",
    dataIndex: "trangThai",
    key: "trangThai",
    render: (text: string) => (
      <Tag color={text === "Đang hoạt động" ? "green" : "red"}>{text}</Tag>
    ),
  },
  {
    title: "Chức năng",
    key: "action",
    render: () => (
      <Space>
        <Button type="primary">Chặn</Button>
        <Button>Sửa</Button>
        <Button danger>Xóa</Button>
      </Space>
    ),
  },
];

export default class Ex5 extends Component {
  render() {
    return (
      <div style={{ padding: 20 }}>
        <h2>Quản lý sinh viên</h2>

        <div style={{ marginBottom: 16, display: "flex", gap: "8px" }}>
          <Button type="primary">Thêm mới sinh viên</Button>

          <Select defaultValue="age" style={{ width: 160 }}>
            <Option value="age">Sắp xếp theo tuổi</Option>
            <Option value="name">Sắp xếp theo tên</Option>
          </Select>

          <Input.Search
            placeholder="Tìm kiếm từ khóa theo tên hoặc email"
            style={{ width: 300 }}
          />
        </div>

        <Table
          columns={columns}
          dataSource={data}
          pagination={{ pageSize: 2 }}
        />
      </div>
    );
  }
}

"use client";
import { useEffect, useState, useMemo } from "react";
import axios from "axios";
import {
  Table,
  Button,
  Modal,
  Form,
  Input,
  message,
  Typography,
  Space,
  Popconfirm,
  Row,
  Col,
  Switch,
} from "antd";
import { PlusOutlined, EditOutlined, DeleteOutlined, ReloadOutlined } from "@ant-design/icons";

const { Title } = Typography;

export default function StudentQuizPage() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [searchText, setSearchText] = useState("");
  const [simulateError, setSimulateError] = useState(false);
  const [form] = Form.useForm();

  const API = "/api/students";
  const failQuery = () => (simulateError ? "?fail=true" : "");

  async function fetchStudents() {
    setLoading(true);
    try {
      const res = await axios.get(`${API}${failQuery()}`);
      setStudents(res.data);
    } catch {
      message.error("Tidak bisa mengambil data siswa!");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchStudents();
  }, []);

  const filteredStudents = useMemo(
    () => students.filter((s) => s.name.toLowerCase().includes(searchText.toLowerCase())),
    [students, searchText]
  );

  function openAdd() {
    setEditing(null);
    form.resetFields();
    setModalOpen(true);
  }

  function openEdit(record) {
    setEditing(record);
    form.setFieldsValue(record);
    setModalOpen(true);
  }

  async function handleSubmit() {
    const values = await form.validateFields();
    try {
      if (editing) {
        const res = await axios.put(`${API}/${editing.id}${failQuery()}`, values);
        setStudents((prev) => prev.map((s) => (s.id === editing.id ? res.data : s)));
        message.success("Update berhasil!");
      } else {
        const res = await axios.post(`${API}${failQuery()}`, values);
        setStudents((prev) => [...prev, res.data]);
        message.success("Tambah data berhasil!");
      }
      setModalOpen(false);
      form.resetFields();
    } catch {
      message.error("Operasi gagal - API error");
    }
  }

  async function handleDelete(id) {
    try {
      await axios.delete(`${API}/${id}${failQuery()}`);
      setStudents((prev) => prev.filter((s) => s.id !== id));
      message.success("Data dihapus!");
    } catch {
      message.error("Gagal menghapus!");
    }
  }

  const columns = [
    { title: "Nama", dataIndex: "name" },
    { title: "NIS", dataIndex: "nis" },
    { title: "Kelas", dataIndex: "class" },
    { title: "Jurusan", dataIndex: "major" },
    {
      title: "Aksi",
      render: (_, r) => (
        <Space>
          <Button onClick={() => openEdit(r)} icon={<EditOutlined />}>Edit</Button>
          <Popconfirm
            title="Yakin hapus?"
            okText="Ya"
            cancelText="Tidak"
            onConfirm={() => handleDelete(r.id)}
          >
            <Button danger icon={<DeleteOutlined />}>Hapus</Button>
          </Popconfirm>
        </Space>
      )
    }
  ];

  return (
    <div style={{ padding: 24 }}>
      <Row justify="space-between" style={{ marginBottom: 16 }}>
        <Title level={3}>Student Management — Quiz</Title>
        <Space>
          <span>Simulate Error</span>
          <Switch checked={simulateError} onChange={setSimulateError} />
          <Button icon={<ReloadOutlined />} onClick={fetchStudents} />
          <Button type="primary" icon={<PlusOutlined />} onClick={openAdd}>
            Add Student
          </Button>
        </Space>
      </Row>

      <Input.Search
        placeholder="Cari nama..."
        allowClear
        onChange={(e) => setSearchText(e.target.value)}
        style={{ maxWidth: 300, marginBottom: 16 }}
      />

      <Table
        columns={columns}
        dataSource={filteredStudents}
        rowKey="id"
        loading={loading}
        pagination={{ pageSize: 6 }}
      />

      <Modal
        title={editing ? "Edit Student" : "Add Student"}
        open={modalOpen}
        onOk={handleSubmit}
        onCancel={() => setModalOpen(false)}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="name"
            label="Nama"
            rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item
            name="nis"
            label="NIS"
            rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="class" label="Kelas">
            <Input />
          </Form.Item>
          <Form.Item name="major" label="Jurusan">
            <Input />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}

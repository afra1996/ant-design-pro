import type { PaginationProps } from 'antd';
import {
  Button,
  Checkbox,
  Col,
  Form,
  Input,
  Row,
  Select,
  Space,
  Table,
  Tag,
} from 'antd';
import type { ColumnsType } from 'antd/es/table';

import React, { useState } from 'react';

const roleTable: React.FC = () => {
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 10,
    total: 100,
  });

  const onFinish = (values: any) => {
    console.log('Success:', values);
  };

  const onFinishFailed = (errorInfo: any) => {
    console.log('Failed:', errorInfo);
  };

  const handleChange = (value: string) => {
    console.log(`selected ${value}`);
  };

  const handleSearch = () => {
    console.log('search');
  };

  const handleReset = () => {
    console.log('reset');
  };

  const handleImport = () => {
    console.log('import');
  };

  interface DataType {
    key: string;
    name: string;
    age: number;
    address: string;
    tags: string[];
  }

  const columns: ColumnsType<DataType> = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
      render: (text) => <a>{text}</a>,
    },
    {
      title: 'Age',
      dataIndex: 'age',
      key: 'age',
    },
    {
      title: 'Address',
      dataIndex: 'address',
      key: 'address',
    },
    {
      title: 'Tags',
      key: 'tags',
      dataIndex: 'tags',
      render: (_, { tags }) => (
        <>
          {tags.map((tag) => {
            let color = tag.length > 5 ? 'geekblue' : 'green';
            if (tag === 'loser') {
              color = 'volcano';
            }
            return (
              <Tag color={color} key={tag}>
                {tag.toUpperCase()}
              </Tag>
            );
          })}
        </>
      ),
    },
    {
      title: 'Action',
      key: 'action',
      render: (_, record) => (
        <Space size="middle">
          <a>Invite {record.name}</a>
          <a>Delete</a>
        </Space>
      ),
    },
  ];

  // 生成模拟数据的函数
  const generateData = (page: number, pageSize: number): DataType[] => {
    const data: DataType[] = [];
    const startKey = (page - 1) * pageSize;

    for (let i = 0; i < pageSize; i++) {
      const key = startKey + i + 1;
      data.push({
        key: key.toString(),
        name: `User ${key}`,
        age: Math.floor(Math.random() * 50) + 20,
        address: `Address ${key}`,
        tags: ['nice', 'developer'],
      });
    }

    return data;
  };

  // 初始数据
  const [data, setData] = useState<DataType[]>(() => generateData(1, 10));

  const handleTableChange: PaginationProps['onChange'] = (page, pageSize) => {
    console.log('Page size changed to:', pageSize);
    console.log('Current page:', page);

    // 更新分页状态
    setPagination({
      current: page,
      pageSize: pageSize,
      total: 100,
    });

    // 根据新的分页参数生成数据
    setData(generateData(page, pageSize));
  };

  return (
    <>
      <Form
        name="basic"
        labelCol={{ span: 8 }}
        wrapperCol={{ span: 16 }}
        initialValues={{
          remember: true,
          status: '1',
        }}
        onFinish={onFinish}
        onFinishFailed={onFinishFailed}
        autoComplete="off"
      >
        <Row>
          <Col span={6}>
            <Form.Item
              label="角色名称"
              name="rolename"
              rules={[{ required: true, message: '请输入角色名称!' }]}
            >
              <Input />
            </Form.Item>
          </Col>
          <Col span={6}>
            <Form.Item
              label="权限字符"
              name="permitCode"
              rules={[{ required: true, message: '请输入权限字符!' }]}
            >
              <Input />
            </Form.Item>
          </Col>
          <Col span={6}>
            <Form.Item label="状态" name="status">
              <Select
                allowClear
                onChange={handleChange}
                options={[
                  {
                    value: '1',
                    label: '启用',
                  },
                  {
                    value: '2',
                    label: '停用',
                  },
                ]}
              />
            </Form.Item>
          </Col>

          <Col span={6}>
            <Button type="primary" onClick={handleSearch}>
              查询
            </Button>
            <Button type="primary" onClick={handleReset}>
              重置
            </Button>
            <Button type="primary" onClick={handleImport}>
              导出
            </Button>
          </Col>
        </Row>
      </Form>
      <Table
        columns={columns}
        dataSource={data}
        pagination={{
          current: pagination.current,
          pageSize: pagination.pageSize,
          total: pagination.total,
          pageSizeOptions: ['10', '20', '50'],
          showSizeChanger: true,
          showQuickJumper: true,
          showLessItems: true,
          showTotal: (total) => `共 ${total} 条数据`,
        }}
        onChange={(pagination) =>
          handleTableChange(pagination.current!, pagination.pageSize!)
        }
      />
    </>
  );
};

export default roleTable;

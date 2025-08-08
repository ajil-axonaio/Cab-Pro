import React from 'react';
import { Layout } from '../components/Layout/Layout';

import { UserList } from '../components/UseList';
import Heading from '../components/heading';

export default function CarAdmin() {
  return (
    <Layout>
        <Heading text="User Administration" />
        <UserList />
        
    </Layout>
  );
}
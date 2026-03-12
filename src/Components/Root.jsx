import React from 'react';
import Nav from './Nav';
import { Outlet } from 'react-router';

const Root = () => {
    return (
        <div className=''>
            <Nav></Nav>
            <Outlet></Outlet>
        </div>
    );
};

export default Root;
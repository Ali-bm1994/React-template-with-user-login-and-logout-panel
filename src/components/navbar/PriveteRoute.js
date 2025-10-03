import { isLogin } from '../../utils';
import React from 'react';
import { Navigate } from 'react-router-dom';

function PriveteRoute({children}) {

    return (
        <>
         {isLogin() ? children : <Navigate to='/login' />}   
        </>
    );
}

export default PriveteRoute;
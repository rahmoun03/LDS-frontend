import React, { useState, useEffect } from 'react'
import Header from '../components/IsolateHeader';
import Footer from '../components/Footer';
import { useLocation } from "react-router-dom";


const Layout = ({ children }) => {

    const location = useLocation();

    const hideFooterPages = ["/hive"];

    const hideFooter = hideFooterPages.includes(location.pathname);
    return (
        <div className="relative min-h-screen">
            <Header />
            {children}
            {!hideFooter && <Footer />}
        </div>
    )
}

export default Layout;
import React from 'react';

/**
 * CartBox - Reusable card component for the Build Section animation
 * @param {string} children - The text content (can include <br /> for line breaks)
 * @param {string} className - Additional classes for positioning/styling
 */
const CartBox = ({ children, className = '', style = {} }) => {
    return (
        <div
            className={`cart-box rounded-xl p-5 ${className}`}
            style={{
                background: 'rgba(255, 255, 255, 0.08)',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
                ...style
            }}
        >
            <p className="text-white text-xl md:text-2xl lg:text-3xl leading-relaxed font-medium p-0">
                {children}
            </p>
        </div>
    );
};

export default CartBox;

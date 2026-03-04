import React from 'react';
import StaggeredMenu from '../../../components/ModernMenu';
import Logo from '../assets/logo.svg';

const menuItems = [
    { label: 'The Hive', hoverLabel: 'Home', link: '/nove' },
    { label: 'Foraging a Profile', hoverLabel: 'Clients', link: '/nove/clients' },
    { label: 'Join the Swarm', hoverLabel: 'Talents', link: '/nove/talents' },
    { label: 'The Vault', link: '/nove/vault' },
    { label: 'Confidentiality & Organization', hoverLabel: 'About Hive', link: '/nove/about' },
    { label: 'Talk to the Queen', hoverLabel: 'Contact', link: '/nove/contact' }
];

const socialItems = [
    { label: 'Twitter', link: 'https://twitter.com' },
    { label: 'GitHub', link: 'https://github.com' },
    { label: 'LinkedIn', link: 'https://linkedin.com' }
];

const NoveMenu = () => {
    return (
        <StaggeredMenu
            isFixed={true}
            position="right"
            items={menuItems}
            socialItems={socialItems}
            displaySocials={true}
            displayItemNumbering={true}
            menuButtonColor="#f9f9f9ff"
            openMenuButtonColor="#f9f9f9ff"
            changeMenuColorOnOpen={true}
            // colors={['#8B5492', '#4C39A7']}
            // logoUrl={Logo}
            accentColor="#ffffffff"
            onMenuOpen={() => console.log('Menu opened')}
            onMenuClose={() => console.log('Menu closed')}
        />
    );
};

export default NoveMenu;
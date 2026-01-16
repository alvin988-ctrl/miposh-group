// components/Navbar.js
import React, { useState, useEffect, useRef } from 'react';
import '../styles/navbar.css';

const Navbar = () => {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const dropdownRef = useRef(null);
  const buttonRef = useRef(null);

  const navItems = [
    { id: 'home', label: 'Home', link: '#' },
    { 
      id: 'miposh-group', 
      label: 'Miposh Group', 
      hasDropdown: true,
      dropdownItems: [
        'Miposh Travels',
        'Miposh Aesthetics',
        'Miposh Farms',
        'Miposh Foods',
        'Miposh Autos',
        'Miposh Kiddin',
        'Miposh Homes',
        'Miposh Media | IT'
      ]
    },
    { id: 'about', label: 'About Us', link: '#' },
    { id: 'contact', label: 'Contact Us', link: '#' }
  ];

  // Handle hover and mouseout
  useEffect(() => {
    const handleMouseEnter = () => {
      setActiveDropdown('miposh-group');
    };

    const handleMouseLeave = (e) => {
      // Check if mouse is leaving to outside the dropdown area
      if (dropdownRef.current && buttonRef.current) {
        if (
          !dropdownRef.current.contains(e.relatedTarget) &&
          !buttonRef.current.contains(e.relatedTarget)
        ) {
          setActiveDropdown(null);
        }
      } else {
        setActiveDropdown(null);
      }
    };

    const button = buttonRef.current;
    const dropdown = dropdownRef.current;

    if (button) {
      button.addEventListener('mouseenter', handleMouseEnter);
      button.addEventListener('mouseleave', handleMouseLeave);
    }

    if (dropdown) {
      dropdown.addEventListener('mouseleave', handleMouseLeave);
    }

    return () => {
      if (button) {
        button.removeEventListener('mouseenter', handleMouseEnter);
        button.removeEventListener('mouseleave', handleMouseLeave);
      }
      if (dropdown) {
        dropdown.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current && 
        !dropdownRef.current.contains(event.target) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target)
      ) {
        setActiveDropdown(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleCompanyClick = (company) => {
    console.log(`Selected: ${company}`);
    setActiveDropdown(null);
    // You can add navigation logic here
  };

  const handleNavClick = (itemId) => {
    if (itemId !== 'miposh-group') {
      setActiveDropdown(null);
    }
    // Add your navigation logic here
  };

  return React.createElement('nav', { className: 'navbar' },
    React.createElement('div', { className: 'nav-container' },
      // Logo
      React.createElement('div', { className: 'nav-logo' },
        React.createElement('div', { className: 'logo-icon' }, 'MG'),
        React.createElement('span', { className: 'logo-text' }, 'Miposh Group')
      ),

      // Desktop Navigation
      React.createElement('div', { className: 'nav-menu' },
        React.createElement('ul', { className: 'nav-list' },
          navItems.map((item) => {
            const navItem = React.createElement('li', { 
              key: item.id, 
              className: `nav-item ${item.hasDropdown ? 'has-dropdown' : ''}` 
            },
              item.hasDropdown ? 
                React.createElement('button', {
                  ref: buttonRef,
                  className: `nav-link ${activeDropdown === item.id ? 'active' : ''}`,
                  onClick: () => handleNavClick(item.id)
                },
                  item.label,
                  React.createElement('span', { className: 'dropdown-arrow' }, '▼')
                ) :
                React.createElement('a', {
                  href: item.link,
                  className: 'nav-link',
                  onClick: () => handleNavClick(item.id)
                }, item.label)
            );

            // Add dropdown if this is Miposh Group and dropdown is active
            if (item.id === 'miposh-group' && activeDropdown === 'miposh-group') {
              return React.createElement(React.Fragment, { key: item.id },
                navItem,
                React.createElement('div', {
                  ref: dropdownRef,
                  className: 'dropdown-menu',
                  style: { display: 'block' }
                },
                  React.createElement('div', { className: 'dropdown-header' },
                    React.createElement('h3', { className: 'dropdown-title' }, 'Our Companies'),
                    React.createElement('p', { className: 'dropdown-subtitle' }, '8 Specialized Divisions')
                  ),
                  React.createElement('div', { className: 'dropdown-grid' },
                    item.dropdownItems.map((company, index) =>
                      React.createElement('button', {
                        key: index,
                        className: 'dropdown-item',
                        onClick: () => handleCompanyClick(company),
                        onMouseEnter: (e) => e.currentTarget.classList.add('hovered'),
                        onMouseLeave: (e) => e.currentTarget.classList.remove('hovered')
                      },
                        React.createElement('div', { className: 'company-icon' },
                          company.split(' ')[1] ? company.split(' ')[1][0] : 'M'
                        ),
                        React.createElement('div', { className: 'company-info' },
                          React.createElement('span', { className: 'company-name' }, company),
                          React.createElement('span', { className: 'company-industry' }, getCompanyIndustry(company))
                        )
                      )
                    )
                  ),
                  React.createElement('div', { className: 'dropdown-footer' },
                    React.createElement('button', { className: 'view-all-btn' },
                      'View All Companies →'
                    )
                  )
                )
              );
            }
            return navItem;
          })
        )
      ),

      // CTA Button
      React.createElement('div', { className: 'nav-actions' },
        React.createElement('button', { className: 'nav-cta' }, 'Get Started')
      ),

      // Mobile Menu Toggle
      React.createElement('button', { 
        className: 'mobile-toggle',
        onClick: () => setActiveDropdown(activeDropdown === 'mobile' ? null : 'mobile')
      },
        React.createElement('span', { className: 'hamburger-line' }),
        React.createElement('span', { className: 'hamburger-line' }),
        React.createElement('span', { className: 'hamburger-line' })
      )
    ),

    // Mobile Menu
    activeDropdown === 'mobile' && React.createElement('div', { className: 'mobile-menu' },
      React.createElement('div', { className: 'mobile-menu-content' },
        navItems.map((item) =>
          React.createElement('div', { key: item.id, className: 'mobile-nav-item' },
            item.hasDropdown ? 
              React.createElement(React.Fragment, null,
                React.createElement('button', {
                  className: 'mobile-nav-link mobile-dropdown-trigger',
                  onClick: () => setActiveDropdown(activeDropdown === 'mobile-dropdown' ? 'mobile' : 'mobile-dropdown')
                },
                  item.label,
                  React.createElement('span', { className: 'mobile-arrow' }, '▼')
                ),
                activeDropdown === 'mobile-dropdown' && React.createElement('div', { className: 'mobile-dropdown' },
                  item.dropdownItems.map((company, index) =>
                    React.createElement('button', {
                      key: index,
                      className: 'mobile-dropdown-item',
                      onClick: () => handleCompanyClick(company)
                    },
                      React.createElement('div', { className: 'mobile-company-icon' },
                        company.split(' ')[1] ? company.split(' ')[1][0] : 'M'
                      ),
                      company
                    )
                  )
                )
              ) :
              React.createElement('a', {
                href: item.link,
                className: 'mobile-nav-link',
                onClick: () => setActiveDropdown(null)
              }, item.label)
          )
        ),
        React.createElement('button', { 
          className: 'mobile-cta',
          onClick: () => setActiveDropdown(null)
        }, 'Get Started')
      )
    )
  );
};

// Helper function to get company industry
const getCompanyIndustry = (companyName) => {
  const industries = {
    'Travels': 'Travel & Tourism',
    'Aesthetics': 'Beauty & Wellness',
    'Farms': 'Agriculture',
    'Foods': 'Food & Beverage',
    'Autos': 'Automotive',
    'Kiddin': 'Childcare & Education',
    'Homes': 'Real Estate',
    'Media': 'Technology & Media'
  };
  
  const key = companyName.split(' ')[1];
  return industries[key] || 'Business Services';
};

export default Navbar;
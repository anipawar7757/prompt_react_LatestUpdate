import { Nav, Dropdown, Row, Col } from 'react-bootstrap';
import { NavLink, Link, useLocation } from 'react-router-dom';
import FeatherIcon from 'feather-icons-react';
import classNames from 'classnames';

type MenuProps = {
    showDownload?: boolean;
    navClass?: string;
    buttonClass?: string;
    loggedInUser?: {};
};

const Menu = ({ navClass, buttonClass, showDownload, loggedInUser }: MenuProps) => {
    let location = useLocation();

    const isActiveRoute = (path: string) => {
        if (location.pathname) {
            return location.pathname.includes(path);
        }
        return false;
    };

    return (
        <Nav as="ul" className={classNames('align-items-lg-center', navClass)}>
            <Dropdown as={'li'} className="nav-item">
                <Dropdown.Toggle
                    as={Nav.Link}
                    id="navbarproduct"
                    end
                    className={classNames('nav-link', ({ ...isActive }) => isActive && 'active')}    
                >
                    Product <FeatherIcon icon="chevron-down" className="d-inline-block icon icon-xxs ms-1 mt-lg-0 mt-1" />
                </Dropdown.Toggle>
                 
                <Dropdown.Menu renderOnMount>
                    <Nav as={'ul'} navbar={false}>
                        <Nav.Item as="li">
                            <NavLink
                                to="/product/Payroll Software"
                                end
                                className={classNames('nav-link', ({ ...isActive }) => isActive && 'active')}
                            >
                              Payroll Software
                            </NavLink>
                        </Nav.Item>
                        

                        <Nav.Item as="li">
                            <NavLink
                                to="/product/Leave Management"
                                end
                                className={classNames('nav-link', ({ ...isActive }) => isActive && 'active')}
                            >
                             Leave Management
                            </NavLink>
                        </Nav.Item>

                        <Nav.Item as="li">
                            <NavLink
                                to="/product/Attendance Management"
                                end
                                className={classNames('nav-link', ({ ...isActive }) => isActive && 'active')}
                            >
                             Attendance Management
                            </NavLink>
                        </Nav.Item>
                                 
                        <Nav.Item as="li">
                            <NavLink
                                to="/product/Performance Management System"
                                end
                                className={classNames('nav-link', ({ ...isActive }) => isActive && 'active')}
                            >
                            Performance Management System
                            </NavLink>
                        </Nav.Item>
                              
                        <Nav.Item as="li">
                            <NavLink
                                to="/product/Employee Service"
                                end
                                className={classNames('nav-link', ({ ...isActive }) => isActive && 'active')}
                            >
                            Employee Service
                            </NavLink>
                        </Nav.Item>

                        <Nav.Item as="li">
                            <NavLink
                                to="/product/Employee Engagement"
                                end
                                className={classNames('nav-link', ({ ...isActive }) => isActive && 'active')}
                            >
                            Employee Engagement
                            </NavLink>
                        </Nav.Item>
                     </Nav>
                 </Dropdown.Menu>
            </Dropdown>

               
            <Nav.Item as="li">
                <NavLink to="/pricing" end className={classNames('nav-link', ({ ...isActive }) => isActive && 'active')}>
                   Pricing
                </NavLink>
            </Nav.Item>

            <Dropdown as={'li'} className="nav-item">
                <Dropdown.Toggle
                    as={Nav.Link}
                    id="navbarresources"
                    end
                    className={classNames('nav-link', ({ ...isActive }) => isActive && 'active')}    
                >
                    Resources <FeatherIcon icon="chevron-down" className="d-inline-block icon icon-xxs ms-1 mt-lg-0 mt-1" />
                </Dropdown.Toggle>
                 
                <Dropdown.Menu renderOnMount>
                    <Nav as={'ul'} navbar={false}>
                        <Nav.Item as="li">
                            <NavLink
                                to="/resources/Payroll Management"
                                end
                                className={classNames('nav-link', ({ ...isActive }) => isActive && 'active')}
                            >
                              Payroll Management
                            </NavLink>
                        </Nav.Item>
                        

                        <Nav.Item as="li">
                            <NavLink
                                to="/resources/Leave Management"
                                end
                                className={classNames('nav-link', ({ ...isActive }) => isActive && 'active')}
                            >
                             Leave Management
                            </NavLink>
                        </Nav.Item>

                        <Nav.Item as="li">
                            <NavLink
                                to="/resources/Attendance Management"
                                end
                                className={classNames('nav-link', ({ ...isActive }) => isActive && 'active')}
                            >
                             Attendance Management
                            </NavLink>
                        </Nav.Item>
                                 
                        <Nav.Item as="li">
                            <NavLink
                                to="/resources/HRMS"
                                end
                                className={classNames('nav-link', ({ ...isActive }) => isActive && 'active')}
                            >
                            HRMS
                            </NavLink>
                        </Nav.Item>
                              
                        <Nav.Item as="li">
                            <NavLink
                                to="/resources/Partners"
                                end
                                className={classNames('nav-link', ({ ...isActive }) => isActive && 'active')}
                            >
                          Partners
                            </NavLink>
                        </Nav.Item>

                        <Nav.Item as="li">
                            <NavLink
                                to="/resources/community"
                                end
                                className={classNames('nav-link', ({ ...isActive }) => isActive && 'active')}
                            >
                          Community
                            </NavLink>
                        </Nav.Item>

                           </Nav>
                 </Dropdown.Menu>
            </Dropdown>


            <Nav.Item as="li">
                <NavLink to="/pages/contact" end className={classNames('nav-link', ({ ...isActive }) => isActive && 'active')}>
                   Contact 
                </NavLink>
            </Nav.Item>



            {showDownload && (
                <>
                    {loggedInUser ? (
                        <Nav.Item as="li">
                            <NavLink to="/auth/logout" className="nav-link btn me-2 shadow-none">
                                Logout
                            </NavLink>
                        </Nav.Item>
                    ) : (
                        <Nav.Item as="li">
                            <NavLink to="/auth/login" className="nav-link btn me-2 shadow-none">
                                Log In
                            </NavLink>
                        </Nav.Item>
                    )}

                                    </>
            )}
        </Nav>
    );
};

export default Menu;

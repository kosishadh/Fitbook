import {NavLink, Outlet} from "react-router-dom";

export default function Layout(){
    return(
        <>
            <header>
                <nav aria-label="Main navigation">
                    <NavLink to="/">FitBook</NavLink>
                    <NavLink to="/gyms">Explore Gyms</NavLink>
                    <NavLink to="/classes">Classes</NavLink>
                    <NavLink to="/trainers">Trainers</NavLink>
                </nav>
            </header>
            <main>
            <Outlet />    
            </main>
            <footer>Fitbook: discover your next session.</footer>    
        </>
    );
}
// import React from "react";
// import { Link } from "@inertiajs/react";

// export default function SuperAdminLayout({children}) {

//     return (
//         <div
//             className="text-white d-flex flex-column p-4"
//             style={{
//                 width: "280px",
//                 background: "#0f172a", // Un bleu-noir plus profond et pro
//                 boxShadow: "4px 0 24px rgba(0,0,0,0.05)"
//             }}
//         >
//             {/* Logo / Brand Header */}
//             <div className="mb-5 ps-2">
//                 <h4 className="fw-bold mb-1 text-uppercase tracking-wider" style={{ color: "#f8fafc", fontSize: "1.1rem" }}>
//                     ENS – Directeur
//                 </h4>
//                 <p className="small mb-0" style={{ color: "#94a3b8" }}>
//                     Espace Super Administration
//                 </p>
//             </div>

//             {/* Navigation Links */}
//             <ul className="nav flex-column gap-1 flex-grow-1">
//                 <li className="nav-item">
//                     <Link
//                         href="/superadmin/dashboard"
//                         className="nav-link rounded-3 px-3 py-2.5 d-flex align-items-center gap-3 transition-all"
//                         style={{
//                             background: "#1e293b",
//                             color: "#f8fafc",
//                             fontWeight: "500",
//                             fontSize: "0.95rem"
//                         }}
//                     >
//                         {/* SVG Icon: Dashboard */}
//                         <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                             <path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
//                         </svg>
//                         Tableau de bord
//                     </Link>
//                 </li>

//                 <li className="nav-item">
//                     <Link
//                         href="/superadmin/vacataires"
//                         className="nav-link rounded-3 px-3 py-2.5 d-flex align-items-center gap-3 text-white-50 opacity-75 st-hover"
//                         style={{
//                             fontSize: "0.95rem",
//                             transition: "all 0.2s"
//                         }}
//                     >
//                         {/* SVG Icon: Users/Teachers */}
//                         <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                             <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
//                             <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
//                         </svg>
//                         Gestion des Vacataires
//                     </Link>
//                 </li>

//                 <li className="nav-item">
//                     <Link
//                         href="/superadmin/admins"
//                         className="nav-link rounded-3 px-3 py-2.5 d-flex align-items-center gap-3 text-white-50 opacity-75 st-hover"
//                         style={{
//                             fontSize: "0.95rem",
//                             transition: "all 0.2s"
//                         }}
//                     >
//                         {/* SVG Icon: Shield/Admin */}
//                         <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                             <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
//                         </svg>
//                         Gestion des Admins
//                     </Link>
//                 </li>
//             </ul>

//             {/* Footer Sidebar (Logout) */}
//             <div className="pt-4 border-top" style={{ borderColor: "#1e293b !important" }}>
//                 <Link
//                     href="/logout"
//                     method="post"
//                     as="button"
//                     className="btn btn-link w-100 text-start text-danger text-decoration-none px-3 py-2 d-flex align-items-center gap-3 rounded-3 logout-hover"
//                     style={{ fontSize: "0.95rem" }}
//                 >
//                     <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
//                         <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
//                     </svg>
//                     Déconnexion
//                 </Link>
//             </div>

//             <div
//                 style={{
//                     flex: 1,
//                     background: "#f8fafc",
//                     minHeight: "100vh",
//                     padding: "30px"
//                 }}
//             >

//                 {children}

//             </div>
//         </div>
//     )

// }
import React from "react";
import { Link } from "@inertiajs/react";

export default function SuperAdminLayout({ children }) {

    return (

        <div className="d-flex">

            {/* SIDEBAR */}
            <div
                className="text-white d-flex flex-column p-4"
                style={{
                    width: "280px",
                    minHeight: "100vh",
                    background: "#0f172a",
                    boxShadow: "4px 0 24px rgba(0,0,0,0.05)"
                }}
            >

                {/* HEADER */}
                <div className="mb-5 ps-2">

                    <h4
                        className="fw-bold mb-1 text-uppercase"
                        style={{
                            color: "#f8fafc",
                            fontSize: "1.1rem"
                        }}
                    >
                        ENS – Directeur
                    </h4>

                    <p
                        className="small mb-0"
                        style={{
                            color: "#94a3b8"
                        }}
                    >
                        Espace Super Administration
                    </p>

                </div>

                {/* NAVIGATION */}
                <ul className="nav flex-column gap-2 flex-grow-1">

                    {/* DASHBOARD */}
                    <li className="nav-item">

                        <Link
                            href="/superadmin/dashboard"
                            className="nav-link rounded-3 px-3 py-3 d-flex align-items-center gap-3 text-white"
                            style={{
                                background: "#1e293b",
                                fontWeight: "600"
                            }}
                        >
                            📊 Tableau de bord
                        </Link>

                    </li>

                    {/* VACATAIRES */}
                    <li className="nav-item">

                        <Link
                            href="/superadmin/vacataires"
                            className="nav-link rounded-3 px-3 py-3 text-white"
                            style={{
                                background: "#17233f"
                            }}
                        >
                            👨‍🏫 Gestion des Vacataires
                        </Link>

                    </li>

                    {/* ADMINS */}
                    <li className="nav-item">

                        <Link
                            href="/superadmin/admins"
                            className="nav-link rounded-3 px-3 py-3 text-white"
                            style={{
                                background: "#17233f"
                            }}
                        >
                            👤 Gestion des Admins
                        </Link>

                    </li>

                </ul>

                {/* LOGOUT */}
                <div className="pt-4 border-top">

                    <Link
                        href="/logout"
                        method="post"
                        as="button"
                        className="btn btn-danger w-100"
                    >
                        Déconnexion
                    </Link>

                </div>

            </div>

            {/* CONTENT */}
            <div
                style={{
                    flex: 1,
                    background: "#f8fafc",
                    minHeight: "100vh",
                    padding: "30px"
                }}
            >

                {children}

            </div>

        </div>

    );

}
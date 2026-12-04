import './style/certificados.css'
import { useEffect, useState } from 'react'

export const Certificados = () => {

    const API_URL = import.meta.env.VITE_API_URL
    const certificados = [
        {
            nombre:'Analisis de Datos Basico',
            link:'https://drive.google.com/file/d/1_m87bSPZ-ZD075nk407AfZa9eoTPyO8C/view?usp=sharing'
        },
        {
            nombre:'Aplicación de la calidad del software en el proceso de Desarrollo',
            link:'https://drive.google.com/file/d/1ooB5ni6pU2o1HXJDEnbyuszmYNLO5J9M/view?usp=sharing'
        },
        {
            nombre:'Apropiación de los conceptos en Ciberseguridad',
            link:'https://drive.google.com/file/d/1OM4vicf11qip5btT6iSFOHufNC6O_YfQ/view?usp=sharing'
        },
        {
            nombre:'Aspectos basicos del desarrollo web',
            link:'https://drive.google.com/file/d/1H99WnXCjL8bykglNlY8jmFe6VOpkx0Hz/view?usp=sharing'
        },
        {
            nombre:'Backend con express',
            link:'https://drive.google.com/file/d/1-fUQ7ivjoXkRf4yQfiejphtUscHv7yHc/view?usp=sharing'
        },
        {
            nombre:'Calidad en el desarrollo de Software',
            link:'https://drive.google.com/file/d/1egaTO3gSfh7QqatvkCNSy1O_hVFgRBD5/view?usp=sharing'
        },
        {
            nombre:'Curso a fondo de gitHub',
            link:'https://drive.google.com/file/d/1cZulqjou8u0a-j0nUIcM-dPe85rVh3Wi/view?usp=sharing'
        },
        {
            nombre:'Introducción al machine learning',
            link:'https://drive.google.com/file/d/1DQeHwHjsClMZD2PX4RVgrzIg6ui_1fXI/view?usp=sharing'
        },
        {
            nombre:'Curso Profesional de TypeScript',
            link:'https://drive.google.com/file/d/1TXs-hbtyZ6Ag92DX7Rg_HTUkHYBwqXy0/view?usp=sharing'
        },
        {
            nombre:'Inteligencia Artificial Aplicada',
            link:'https://drive.google.com/file/d/1mbJfieVodrEMl8q4lKtji0PgHwjUAeCk/view?usp=sharing'
        },
        {
            nombre:'Curso Power BI',
            link:'https://drive.google.com/file/d/1o5i7rOeXbxbpOiSFG7d51ysEcEMxELh0/view?usp=sharing'
        },
        {
            nombre:'ChatGPT-ando Diálogos con la inteligencia artificial',
            link:'https://drive.google.com/file/d/1CizPbymwuy3FhCeOoW0-vZw1qiUhZpmp/view?usp=sharing'
        },
        {
            nombre:'ChatGPT',
            link:'https://drive.google.com/file/d/19myzqbz5C9UExRDHn1eByBmYzxSlMlTQ/view?usp=sharing'
        },
        {
            nombre:'Comprendiendo el Internet',
            link:'https://drive.google.com/file/d/1-bkJdpufCY5StH7SzVAcWA_yuxAsfejS/view?usp=sharing'
        },
        {
            nombre:'Conceptualizacion del lenguaje de proframación C++',
            link:'https://drive.google.com/file/d/1QxrDGlSvnaYi5GPU9kephD_QsbW1QYzS/view?usp=sharing'
        },
        {
            nombre:'Construcción de bases de datos con MySQL',
            link:'https://drive.google.com/file/d/1mFmVTDcQ58fLL3UsVR-TK0YT2R_U2YU7/view?usp=sharing'
        },
        {
            nombre:'Creación y Diseño de Paginas Web',
            link:'https://drive.google.com/file/d/1ljf9EfQucVvM6I6Q2yhmo31vX6gyw6KR/view?usp=sharing'
        },
        {
            nombre:'Desarrollo web desde cero',
            link:'https://drive.google.com/file/d/15P0V1jTgtHIuCiNkbQyzwwoGP-s6wPmD/view?usp=sharing'
        },
        {
            nombre:'Desarrollo Backend con Node.Js y MongoDB',
            link:'https://drive.google.com/file/d/1SX_kqWRQqyRkoyOehG_2xo7_lKi1GjMi/view?usp=sharing'
        },
        {
            nombre:'Desarrollo de sitios para la Web',
            link:'https://drive.google.com/file/d/1HhkAF6r9BzTP1beIuAtPokg7GqFyeUZi/view?usp=sharing'
        },
        {
            nombre:'Desarrollo Frontend con React',
            link:'https://drive.google.com/file/d/1wvvPuPw_qnYLyHlPfkVE0ooiTJ0XTOTy/view?usp=sharing'
        },
        {
            nombre:'Programación Básica',
            link:'https://drive.google.com/file/d/1DG2Yj5xPyF81nXPLulbcYo6a-Qz49i0c/view?usp=sharing'
        },
        {
            nombre:'Diseño Responsive',
            link:'https://drive.google.com/file/d/1GJbUoxSEr46BJZ4rRYqGM36aZ7XVFHFA/view?usp=sharing'
        },
        {
            nombre:'Domina la IA con Gemini',
            link:'https://drive.google.com/file/d/1qMVGv4qR7gB030Hr0MFBNB2jeOsL1IS9/view?usp=sharing'
        },
        {
            nombre:'fundamentos en HTML CSS y JS',
            link:'https://drive.google.com/file/d/1-9c7Bq2w9dLBaRXf2wQtcoIAfeemACnG/view?usp=sharing'
        },
        {
            nombre:'Git para Todos',
            link:'https://drive.google.com/file/d/1stFPkn52LJqJY2rCJZEeetUp7ocfzZYx/view?usp=sharing'
        },
        {
            nombre:'Inteligencia Artificial aplicada al aprendizaje',
            link:'https://drive.google.com/file/d/1wqBa9CfBbhJTd9e-56CdU9Ftu37U8BWi/view?usp=sharing'
        },
        {
            nombre:'Introduccion a la programación con Python',
            link:'https://drive.google.com/file/d/1zyZpIdA5H6byoHNE465_jAcxBvWe2OA-/view?usp=sharing'
        },
        {
            nombre:'Introduccion al desarrollo web mediante VSC code',
            link:'https://drive.google.com/file/d/1kDeMh7ZId2lmOtdEqI7MIumv-qLwlWBh/view?usp=sharing'
        },
        {
            nombre:'Introduccion al marketing digital',
            link:'https://drive.google.com/file/d/1SrTx4Likt5sxompDNKFbYSd4MAsILoHv/view?usp=sharing'
        },
        {
            nombre:'JavaScript Interactivo',
            link:'https://drive.google.com/file/d/1dp2JYrAAZ6rLinZ3hD1o1Z05IrXDfeZP/view?usp=sharing'
        },
        {
            nombre:'JavaScript essential',
            link:'https://drive.google.com/file/d/1aW7hcZ5y3rcOCDCYSBuLx4VI7NKAsxA2/view?usp=sharing'
        },
        {
            nombre:'Pensamiento critico en la era de la IA',
            link:'https://drive.google.com/file/d/1o_e4B4NcKfQmZLP14iewXvdxVsLWVZDj/view?usp=sharing'
        },
        {
            nombre:'Programación Web Basica con HTML CSS y JavaScript',
            link:'https://drive.google.com/file/d/1ntRKGSLC7VEqqNdJ76X8Smyk6jT4gG9j/view?usp=sharing'
        },
        {
            nombre:'SQL y bases de datos relacionales',
            link:'https://drive.google.com/file/d/1VcQEPHyfczQw6bwepMVQ0zCOZxeIwo_K/view?usp=sharing'
        },
        {
            nombre:'Una mirada a la educación digital',
            link:'https://drive.google.com/file/d/1o_sIGG0eFdxWaBZ0SeQWFquzT15z-LgK/view?usp=sharing'
        },
        {
            nombre:'Que es open source',
            link:'https://drive.google.com/file/d/1iDe5ScfoUh5xItQAZJ8cnFZv8dv0qo3C/view?usp=sharing'
        },
        {
            nombre:'Laboratorio PHP con ejercicios prácticos',
            link:'https://drive.google.com/file/d/1rKpornzCRGEMrveNjnkKLMXy8mrpyQ82/view?usp=sharing'
        },
        {
            nombre:'Curso profesional de PHP',
            link:'https://drive.google.com/file/d/1f_lz8mDSH9dGmit56bfrPoU5fEeuu6dw/view?usp=sharing'
        },
        {
            nombre:'Curso profesional de Docker',
            link:'https://drive.google.com/file/d/1JJBSUwm7ezrfzBNgGJGavQBUesTWdgYC/view?usp=sharing'
        },
    ]

    const [certificate, setCertificate] = useState([])

    useEffect(() => {
        const getCertificados = async () => {
            try {
                const res = await fetch(`${API_URL}/certificados`, {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json'
                    }
                })
                
                if(!res.ok){
                    throw new Error('Error al obtener certificados')
                }

                const datos = await res.json()

                setCertificate(datos)


            } catch (error) {
                console.error(error)
            }

        }

        getCertificados()

    }, [])

    return(
        <section className="certificados-section">
        <>
        <h2>Mis Certificados</h2>

        <ul>
        {certificados.map((certificado, index) => {
            return(
                <li key={index}>
                    <div className="certificadoImg">
                        <img src="/icons8-diploma-64.png" alt="" />
                    </div>
                    <div className="certificadoBtn">
                        <p>{certificado.nombre}</p>
                        <button onClick={() => window.open(certificado.link)}>Ver</button>
                    </div>
                    <hr />
                </li>
            )
        })}
        {certificate.map(({ id, nombre, enlace }) => (
            <>
                <li key={id}>
                    <div className="certificadoImg">
                        <img src="/icons8-diploma-64.png" alt="" />
                    </div>
                    <div className="certificadoBtn">
                        <p>{nombre}</p>
                        <button onClick={() => window.open(enlace)}>Ver</button>
                    </div>
                    <hr />
                </li>
            </>
        ))}
        </ul>
        </>
        </section>
    )
}


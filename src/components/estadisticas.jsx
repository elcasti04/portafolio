import './style/estadisticas.css'
import { GoProjectSymlink } from "react-icons/go";
import { MdSentimentVerySatisfied, MdDeveloperBoard } from "react-icons/md";
// import { VscDeveloperTools } from "react-icons/vsc";
// import { descargar } from '../utils/descargar.js'
export const Estadisticas = () => {

	return (
		<div className="estadisticas">

		    <div className="estadistica">
		        <GoProjectSymlink />
		        <h2>15+</h2>
		        <p>Proyectos realizados</p>
		    </div>
			
		    <div className="estadistica">
		        <MdSentimentVerySatisfied />
		        <h2>100%</h2>
		        <p>Clientes satisfechos</p>
		    </div>
			
		    <div className="estadistica">
		        <MdDeveloperBoard />
		        <h2>4</h2>
		        <p>Aplicaciones full stack</p>
		    </div>
			
		</div>
	);
};

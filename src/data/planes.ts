// Paquetes de previsión y precios. Fuente: PDF del cliente "Servicios a previsión" (18/11/2026), que sustituye a la página
// "Planes de Previsión" del documento de contenido. Oriente no ofrece servicios a previsión, y en Montemorelos e Hidalgo
// solo hay servicios de 24 hrs.
// Precios de Matriz actualizados por el cliente el 08/12/2026.
// `detalle` conserva la descripción del material anterior para los paquetes que siguen igual.
// TODO (cliente): IVA y cómo aplica el financiamiento (10% de enganche + hasta 36 meses sin intereses) sobre estas cifras.

export interface Plan {
	tipo: string;
	velacion: string;
	detalle: string;
	lista: number;
	contado: number;
}

export const gruposDePlanes: { sucursal: string; planes: Plan[] }[] = [
	{
		sucursal: 'Matriz',
		planes: [
			{ tipo: 'Servicio opcional (inhumación o cremación)', velacion: '12 hrs', detalle: 'Ataúd mod. básico en venta', lista: 38300, contado: 34800 },
			{ tipo: 'Servicio opcional (inhumación o cremación)', velacion: '24 hrs', detalle: 'Ataúd mod. básico en venta', lista: 45600, contado: 41500 },
		],
	},
	{
		sucursal: 'Montemorelos e Hidalgo',
		planes: [
			{ tipo: 'Servicio de inhumación (sepultar)', velacion: '24 hrs', detalle: 'Ataúd mod. básico en venta', lista: 27500, contado: 24600 },
			{ tipo: 'Servicio de velación y cremación', velacion: '24 hrs', detalle: 'Ataúd mod. Gama en renta + crematorio particular', lista: 38500, contado: 34600 },
		],
	},
	{
		sucursal: 'Cualquier sucursal',
		planes: [{ tipo: 'Servicio directo', velacion: 'Sin velación', detalle: 'Urna básica de madera', lista: 23000, contado: 21500 }],
	},
];

export const incluyenTodos = [
	'Asesoría para el funeral',
	'Personal de atención y servicio',
	'Traslado local',
	'Embalsamamiento',
	'Arreglo estético (aseo, vestido y maquillado)',
	'Capilla de velación',
	'Servicio de oratorio sin sacerdote',
	'Ataúd metálico (según nivel adquirido)',
	'Servicio de cafetería',
	'Traslado a horno crematorio de la empresa (opcional)',
	'Servicio de horno crematorio (opcional)',
	'Urna básica',
];

export const pesos = (n: number) =>
	n.toLocaleString('es-MX', { style: 'currency', currency: 'MXN', maximumFractionDigits: 0 });

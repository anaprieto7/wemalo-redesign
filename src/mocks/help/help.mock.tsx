import { ReactNode } from "react";

/* -------------------------------------------
 *  DASHBOARD
 * ------------------------------------------*/
const mockDashboardHelp: ReactNode = (
  <>
    <p>
      El <strong>Dashboard</strong> te muestra una visión general de tu operación:
      órdenes OUT/IN, stock y KPIs clave.
    </p>
    <p>
      Utilízalo para detectar cuellos de botella, retrasos en picking/packing y
      comportamientos anómalos en tus almacenes.
    </p>
    <p>
      Desde aquí puedes navegar rápidamente a Goods Outgoing, Goods Incoming, Inventory
      y Reports para ver datos detallados.
    </p>
  </>
);

/* -------------------------------------------
 *  GOODS OUTGOING → Orders Out List
 * ------------------------------------------*/
const mockOrdersOutHelp: ReactNode = (
  <>
    <p>
      La <strong>Orders Out List</strong> muestra todas las órdenes de salida, incluyendo
      su estado de picking, packing y envío.
    </p>
    <p>
      Puedes filtrar por <strong>estado</strong>, <strong>cliente</strong>,
      <strong>warehouse</strong> y <strong>rango de fechas</strong>.
    </p>
    <p>
      Usa esta vista para gestionar el flujo de salida del almacén, priorizar órdenes
      urgentes y revisar incidencias.
    </p>
  </>
);

/* -------------------------------------------
 *  GOODS INCOMING → Orders In
 * ------------------------------------------*/
const mockOrdersInHelp: ReactNode = (
  <>
    <p>
      La vista de <strong>Orders In</strong> muestra las recepciones programadas y las
      que están en progreso.
    </p>
    <p>
      Aquí puedes ver información sobre cantidades recibidas, diferencias, incidencias
      y asignación a ubicaciones.
    </p>
    <p>
      Usa esta sección para coordinar recepciones con el equipo de almacén.
    </p>
  </>
);

/* -------------------------------------------
 *  INVENTORY / STOCK
 * ------------------------------------------*/
const mockInventoryHelp: ReactNode = (
  <>
    <p>
      <strong>Inventory</strong> muestra existencias actuales, movimientos,
      discrepancias y disponibilidad por almacén.
    </p>
    <p>
      Puedes revisar productos con bajo stock, movimientos de ubicación y
      diferencias detectadas.
    </p>
    <p>
      Ideal para auditorías, control interno y optimización del espacio.
    </p>
  </>
);

/* -------------------------------------------
 *  MASTER DATA
 * ------------------------------------------*/
const mockMasterDataHelp: ReactNode = (
  <>
    <p>
      <strong>Master Data</strong> contiene la información base de tu operación:
      productos, clientes, ubicaciones y configuraciones generales.
    </p>
    <p>
      Aquí puedes editar detalles clave para garantizar que los procesos de
      picking/packing y la integración con sistemas externos funcionen correctamente.
    </p>
  </>
);

/* -------------------------------------------
 *  EXPORTS
 * ------------------------------------------*/

export {
  mockDashboardHelp,
  mockOrdersOutHelp,
  mockOrdersInHelp,
  mockInventoryHelp,
  mockMasterDataHelp,
};

import { useContext, useEffect } from 'react';
import { AppContext } from '../../application/context/AppContext';
import { MainLayout } from '../layouts/MainLayout';

export function Dashboard() {
  const { salesReport, loadSalesReport } = useContext(AppContext);
  const vendorId = 'vendor1';

  useEffect(() => {
    loadSalesReport(vendorId);
  }, [loadSalesReport]);

  const mockChartData = [
    { day: 'Lun', sales: 1200 },
    { day: 'Mar', sales: 1900 },
    { day: 'Mié', sales: 1500 },
    { day: 'Jue', sales: 2200 },
    { day: 'Vie', sales: 2800 },
    { day: 'Sab', sales: 2390 },
    { day: 'Dom', sales: 2300 },
  ];

  const maxSales = Math.max(...mockChartData.map(d => d.sales));

  return (
    <MainLayout>
      <h1 className="text-4xl font-bold mb-8"> Dashboard de ventas</h1>

      {/* Estadísticas */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="card bg-gradient-to-br from-blue-400 to-blue-600 text-white shadow-lg">
          <div className="card-body">
            <h3 className="text-sm opacity-80">Total de órdenes</h3>
            <p className="text-3xl font-bold">{salesReport?.total || 0}</p>
          </div>
        </div>
        <div className="card bg-gradient-to-br from-yellow-400 to-yellow-600 text-white shadow-lg">
          <div className="card-body">
            <h3 className="text-sm opacity-80">Pendientes</h3>
            <p className="text-3xl font-bold">{salesReport?.pending || 0}</p>
          </div>
        </div>
        <div className="card bg-gradient-to-br from-green-400 to-green-600 text-white shadow-lg">
          <div className="card-body">
            <h3 className="text-sm opacity-80">Entregadas</h3>
            <p className="text-3xl font-bold">{salesReport?.delivered || 0}</p>
          </div>
        </div>
        <div className="card bg-gradient-to-br from-purple-400 to-purple-600 text-white shadow-lg">
          <div className="card-body">
            <h3 className="text-sm opacity-80">Ingresos totales</h3>
            <p className="text-3xl font-bold">Q4,823.00</p>
          </div>
        </div>
      </div>

      {/* Gráfico de ventas */}
      <div className="card bg-base-100 shadow-lg mb-8">
        <div className="card-body">
          <h2 className="card-title mb-6">Ventas de la semana</h2>
          <div className="flex items-end justify-between h-64 gap-2">
            {mockChartData.map((data) => (
              <div key={data.day} className="flex flex-col items-center flex-1">
                <div
                  className="bg-gradient-to-t from-green-500 to-green-300 rounded-t w-full transition-all hover:opacity-80"
                  style={{ height: `${(data.sales / maxSales) * 100}%` }}
                  title={`${data.day}: Q${data.sales}`}
                ></div>
                <div className="text-center mt-2 text-sm font-semibold">{data.day}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Órdenes recientes */}
      <div className="card bg-base-100 shadow-lg">
        <div className="card-body">
          <h2 className="card-title mb-6">Órdenes recientes</h2>
          <div className="overflow-x-auto">
            <table className="table">
              <thead>
                <tr>
                  <th>ID Orden</th>
                  <th>Cliente</th>
                  <th>Monto</th>
                  <th>Estado</th>
                  <th>Fecha</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>#1001</td>
                  <td>Cliente 1</td>
                  <td>Q91.98</td>
                  <td><span className="badge badge-success">Entregada</span></td>
                  <td>01 Mayo 2024</td>
                </tr>
                <tr>
                  <td>#1002</td>
                  <td>Cliente 2</td>
                  <td>Q32.99</td>
                  <td><span className="badge badge-info">Enviada</span></td>
                  <td>08 Mayo 2024</td>
                </tr>
                <tr>
                  <td>#1003</td>
                  <td>Cliente 3</td>
                  <td>Q124.97</td>
                  <td><span className="badge badge-warning">Pendiente</span></td>
                  <td>09 Mayo 2024</td>
                </tr>
                <tr>
                  <td>#1004</td>
                  <td>Cliente 1</td>
                  <td>Q74.97</td>
                  <td><span className="badge badge-info">Confirmada</span></td>
                  <td>09 Mayo 2024</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

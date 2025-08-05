import React, { useState, useEffect } from 'react';
import { Search, Plus, Edit3, Trash2, DollarSign, Users, Calendar, FileText, Home, CreditCard, Settings, BarChart3, User, Phone, Mail, MapPin } from 'lucide-react';

const CentroJubiladosCRUD = () => {
  const [socios, setSocios] = useState([]);
  const [activeSection, setActiveSection] = useState('dashboard');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingSocio, setEditingSocio] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({
    nombre: '',
    dni: '',
    telefono: '',
    fechaIngreso: '',
    cuotaMensual: 15000,
    ultimoPago: '',
    estado: 'Al día'
  });

  const estadoColors = {
    'Al día': 'bg-emerald-100 text-emerald-800 border-emerald-200',
    'Atrasado': 'bg-rose-100 text-rose-800 border-rose-200',
    'Exento': 'bg-violet-100 text-violet-800 border-violet-200'
  };

  const menuItems = [
    { id: 'dashboard', label: 'Panel Principal', icon: Home, color: 'text-teal-600' },
    { id: 'socios', label: 'Gestión de Socios', icon: Users, color: 'text-indigo-600' },
    { id: 'pagos', label: 'Control de Pagos', icon: CreditCard, color: 'text-pink-600' },
    { id: 'reportes', label: 'Reportes', icon: BarChart3, color: 'text-orange-600' },
    { id: 'configuracion', label: 'Configuración', icon: Settings, color: 'text-purple-600' }
  ];

  const resetForm = () => {
    setFormData({
      nombre: '',
      dni: '',
      telefono: '',
      fechaIngreso: '',
      cuotaMensual: 15000,
      ultimoPago: '',
      estado: 'Al día'
    });
  };

  const handleSubmit = () => {
    // Validación básica
    if (!formData.nombre || !formData.dni || !formData.fechaIngreso) {
      alert('Por favor complete los campos obligatorios: Nombre, DNI y Fecha de Ingreso');
      return;
    }
    
    if (editingSocio) {
      setSocios(socios.map(socio => 
        socio.id === editingSocio.id 
          ? { ...formData, id: editingSocio.id }
          : socio
      ));
    } else {
      const newSocio = {
        ...formData,
        id: Math.max(...socios.map(s => s.id), 0) + 1
      };
      setSocios([...socios, newSocio]);
    }
    
    setModalOpen(false);
    setEditingSocio(null);
    resetForm();
  };

  const handleEdit = (socio) => {
    setEditingSocio(socio);
    setFormData(socio);
    setModalOpen(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('¿Está seguro de que desea eliminar este socio?')) {
      setSocios(socios.filter(socio => socio.id !== id));
    }
  };

  const filteredSocios = socios.filter(socio =>
    socio.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    socio.dni.includes(searchTerm)
  );

  const totalSocios = socios.length;
  const sociosAlDia = socios.filter(s => s.estado === 'Al día').length;
  const sociosAtrasados = socios.filter(s => s.estado === 'Atrasado').length;
  const sociosExentos = socios.filter(s => s.estado === 'Exento').length;
  const ingresosMensuales = socios.reduce((sum, s) => sum + (s.estado !== 'Exento' ? s.cuotaMensual : 0), 0);

  const renderDashboard = () => (
    <div className="space-y-8">
      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-xl shadow-lg p-6 border border-teal-100">
          <div className="flex items-center">
            <div className="p-3 bg-teal-500 rounded-lg">
              <Users className="h-8 w-8 text-white" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-teal-700">Total Socios</p>
              <p className="text-3xl font-bold text-teal-900">{totalSocios}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-emerald-50 to-green-50 rounded-xl shadow-lg p-6 border border-emerald-100">
          <div className="flex items-center">
            <div className="p-3 bg-emerald-500 rounded-lg">
              <Calendar className="h-8 w-8 text-white" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-emerald-700">Al Día</p>
              <p className="text-3xl font-bold text-emerald-900">{sociosAlDia}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-rose-50 to-red-50 rounded-xl shadow-lg p-6 border border-rose-100">
          <div className="flex items-center">
            <div className="p-3 bg-rose-500 rounded-lg">
              <FileText className="h-8 w-8 text-white" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-rose-700">Atrasados</p>
              <p className="text-3xl font-bold text-rose-900">{sociosAtrasados}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-violet-50 to-purple-50 rounded-xl shadow-lg p-6 border border-violet-100">
          <div className="flex items-center">
            <div className="p-3 bg-violet-500 rounded-lg">
              <DollarSign className="h-8 w-8 text-white" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-violet-700">Ingresos Mes</p>
              <p className="text-3xl font-bold text-violet-900">${ingresosMensuales.toLocaleString()}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-lg border border-gray-100">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Acciones Rápidas</h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button
              onClick={() => {
                resetForm();
                setEditingSocio(null);
                setModalOpen(true);
              }}
              className="flex items-center p-4 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-lg hover:from-indigo-600 hover:to-purple-700 transition-all transform hover:scale-105"
            >
              <Plus className="h-5 w-5 mr-3" />
              Agregar Nuevo Socio
            </button>
            <button
              onClick={() => setActiveSection('pagos')}
              className="flex items-center p-4 bg-gradient-to-r from-pink-500 to-rose-600 text-white rounded-lg hover:from-pink-600 hover:to-rose-700 transition-all transform hover:scale-105"
            >
              <CreditCard className="h-5 w-5 mr-3" />
              Registrar Pago
            </button>
            <button
              onClick={() => setActiveSection('reportes')}
              className="flex items-center p-4 bg-gradient-to-r from-orange-500 to-amber-600 text-white rounded-lg hover:from-orange-600 hover:to-amber-700 transition-all transform hover:scale-105"
            >
              <BarChart3 className="h-5 w-5 mr-3" />
              Ver Reportes
            </button>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-xl shadow-lg border border-gray-100">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Actividad Reciente</h3>
        </div>
        <div className="p-6">
          <div className="text-gray-500 text-center py-8">
            No hay actividad reciente para mostrar
          </div>
        </div>
      </div>
    </div>
  );

  const renderSocios = () => (
    <div className="space-y-6">
      {/* Controls */}
      <div className="bg-white rounded-xl shadow-lg border border-gray-100">
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <input
                type="text"
                placeholder="Buscar por nombre o DNI..."
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent w-full sm:w-80"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <button
              onClick={() => {
                resetForm();
                setEditingSocio(null);
                setModalOpen(true);
              }}
              className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-lg hover:from-indigo-600 hover:to-purple-700 transition-all transform hover:scale-105"
            >
              <Plus className="h-4 w-4 mr-2" />
              Nuevo Socio
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gradient-to-r from-gray-50 to-gray-100">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Socio</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">DNI</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Teléfono</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ingreso</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Cuota</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Último Pago</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Estado</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredSocios.map((socio) => (
                <tr key={socio.id} className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="h-10 w-10 bg-gradient-to-br from-indigo-400 to-purple-500 rounded-full flex items-center justify-center">
                        <User className="h-5 w-5 text-white" />
                      </div>
                      <div className="ml-4">
                        <div className="font-medium text-gray-900">{socio.nombre}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{socio.dni}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{socio.telefono}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {socio.fechaIngreso ? new Date(socio.fechaIngreso).toLocaleDateString('es-AR') : '-'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-semibold">
                    ${socio.cuotaMensual.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {socio.ultimoPago ? new Date(socio.ultimoPago).toLocaleDateString('es-AR') : '-'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full border ${estadoColors[socio.estado]}`}>
                      {socio.estado}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleEdit(socio)}
                        className="text-indigo-600 hover:text-indigo-900 transition-colors p-1 hover:bg-indigo-50 rounded"
                      >
                        <Edit3 className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(socio.id)}
                        className="text-rose-600 hover:text-rose-900 transition-colors p-1 hover:bg-rose-50 rounded"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderPagos = () => {
    const sociosConDeuda = socios.filter(s => s.estado === 'Atrasado');
    const sociosAlDia = socios.filter(s => s.estado === 'Al día');
    const sociosExentos = socios.filter(s => s.estado === 'Exento');

    const calcularMesesAtraso = (ultimoPago) => {
      if (!ultimoPago) return 'Sin pagos';
      const fechaUltimoPago = new Date(ultimoPago);
      const fechaActual = new Date();
      const diffTime = fechaActual - fechaUltimoPago;
      const diffMonths = Math.floor(diffTime / (1000 * 60 * 60 * 24 * 30));
      return diffMonths > 1 ? `${diffMonths} meses` : diffMonths === 1 ? '1 mes' : 'Al día';
    };

    const registrarPago = (socioId) => {
      const fechaHoy = new Date().toISOString().split('T')[0];
      setSocios(socios.map(socio => 
        socio.id === socioId 
          ? { ...socio, ultimoPago: fechaHoy, estado: 'Al día' }
          : socio
      ));
    };

    return (
      <div className="space-y-6">
        {/* Resumen de Pagos */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-emerald-50 to-green-50 rounded-xl shadow-lg p-6 border border-emerald-100">
            <div className="flex items-center">
              <div className="p-3 bg-emerald-500 rounded-lg">
                <Calendar className="h-6 w-6 text-white" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-emerald-700">Socios al Día</p>
                <p className="text-2xl font-bold text-emerald-900">{sociosAlDia.length}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-rose-50 to-red-50 rounded-xl shadow-lg p-6 border border-rose-100">
            <div className="flex items-center">
              <div className="p-3 bg-rose-500 rounded-lg">
                <FileText className="h-6 w-6 text-white" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-rose-700">Con Deuda</p>
                <p className="text-2xl font-bold text-rose-900">{sociosConDeuda.length}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-violet-50 to-purple-50 rounded-xl shadow-lg p-6 border border-violet-100">
            <div className="flex items-center">
              <div className="p-3 bg-violet-500 rounded-lg">
                <Users className="h-6 w-6 text-white" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-violet-700">Exentos</p>
                <p className="text-2xl font-bold text-violet-900">{sociosExentos.length}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Socios con Deuda */}
        {sociosConDeuda.length > 0 && (
          <div className="bg-white rounded-xl shadow-lg border border-gray-100">
            <div className="px-6 py-4 border-b border-gray-200 bg-gradient-to-r from-rose-500 to-red-500">
              <h3 className="text-lg font-semibold text-white">Socios con Deuda Pendiente</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Socio</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Cuota Mensual</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Último Pago</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Atraso</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Deuda Estimada</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {sociosConDeuda.map((socio) => {
                    const mesesAtraso = calcularMesesAtraso(socio.ultimoPago);
                    const deudaEstimada = typeof mesesAtraso === 'string' && mesesAtraso.includes('meses') 
                      ? parseInt(mesesAtraso) * socio.cuotaMensual 
                      : socio.cuotaMensual;
                    
                    return (
                      <tr key={socio.id} className="hover:bg-rose-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="h-10 w-10 bg-gradient-to-br from-rose-400 to-red-500 rounded-full flex items-center justify-center">
                              <User className="h-5 w-5 text-white" />
                            </div>
                            <div className="ml-4">
                              <div className="font-medium text-gray-900">{socio.nombre}</div>
                              <div className="text-sm text-gray-500">DNI: {socio.dni}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">
                          ${socio.cuotaMensual.toLocaleString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {socio.ultimoPago ? new Date(socio.ultimoPago).toLocaleDateString('es-AR') : 'Sin pagos'}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-rose-100 text-rose-800">
                            {mesesAtraso}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-rose-600">
                          ${deudaEstimada.toLocaleString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <button
                            onClick={() => registrarPago(socio.id)}
                            className="inline-flex items-center px-3 py-1 bg-emerald-500 text-white text-sm rounded-lg hover:bg-emerald-600 transition-colors"
                          >
                            <CreditCard className="h-4 w-4 mr-1" />
                            Registrar Pago
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Socios al Día */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-100">
          <div className="px-6 py-4 border-b border-gray-200 bg-gradient-to-r from-emerald-500 to-green-500">
            <h3 className="text-lg font-semibold text-white">Socios al Día con sus Cuotas</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Socio</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Cuota Mensual</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Último Pago</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Estado</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {sociosAlDia.map((socio) => (
                  <tr key={socio.id} className="hover:bg-emerald-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="h-10 w-10 bg-gradient-to-br from-emerald-400 to-green-500 rounded-full flex items-center justify-center">
                          <User className="h-5 w-5 text-white" />
                        </div>
                        <div className="ml-4">
                          <div className="font-medium text-gray-900">{socio.nombre}</div>
                          <div className="text-sm text-gray-500">DNI: {socio.dni}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">
                      ${socio.cuotaMensual.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {socio.ultimoPago ? new Date(socio.ultimoPago).toLocaleDateString('es-AR') : 'Sin registro'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                        Al día
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <button
                        onClick={() => registrarPago(socio.id)}
                        className="inline-flex items-center px-3 py-1 bg-indigo-500 text-white text-sm rounded-lg hover:bg-indigo-600 transition-colors"
                      >
                        <CreditCard className="h-4 w-4 mr-1" />
                        Nuevo Pago
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Socios Exentos */}
        {sociosExentos.length > 0 && (
          <div className="bg-white rounded-xl shadow-lg border border-gray-100">
            <div className="px-6 py-4 border-b border-gray-200 bg-gradient-to-r from-violet-500 to-purple-500">
              <h3 className="text-lg font-semibold text-white">Socios Exentos de Pago</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Socio</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Fecha de Ingreso</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Estado</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {sociosExentos.map((socio) => (
                    <tr key={socio.id} className="hover:bg-violet-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="h-10 w-10 bg-gradient-to-br from-violet-400 to-purple-500 rounded-full flex items-center justify-center">
                            <User className="h-5 w-5 text-white" />
                          </div>
                          <div className="ml-4">
                            <div className="font-medium text-gray-900">{socio.nombre}</div>
                            <div className="text-sm text-gray-500">DNI: {socio.dni}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {socio.fechaIngreso ? new Date(socio.fechaIngreso).toLocaleDateString('es-AR') : '-'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-violet-100 text-violet-800 border border-violet-200">
                          Exento
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderReportes = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Reportes y Estadísticas</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-teal-50 to-cyan-50 p-4 rounded-lg border border-teal-100">
            <h4 className="font-semibold text-teal-900 mb-2">Resumen General</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-teal-700">Total de Socios:</span>
                <span className="font-semibold text-teal-900">{totalSocios}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-teal-700">Socios al Día:</span>
                <span className="font-semibold text-emerald-700">{sociosAlDia}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-teal-700">Socios Atrasados:</span>
                <span className="font-semibold text-rose-700">{sociosAtrasados}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-teal-700">Socios Exentos:</span>
                <span className="font-semibold text-violet-700">{sociosExentos}</span>
              </div>
            </div>
          </div>
          <div className="bg-gradient-to-br from-violet-50 to-purple-50 p-4 rounded-lg border border-violet-100">
            <h4 className="font-semibold text-violet-900 mb-2">Ingresos</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-violet-700">Ingresos Mensuales:</span>
                <span className="font-semibold text-violet-900">${ingresosMensuales.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-violet-700">Promedio por Socio:</span>
                <span className="font-semibold text-violet-900">
                  ${totalSocios > 0 ? Math.round(ingresosMensuales / totalSocios).toLocaleString() : '0'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderConfiguracion = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Configuración del Sistema</h3>
        <div className="text-gray-500 text-center py-8">
          Configuraciones del sistema - Próximamente disponible
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch(activeSection) {
      case 'dashboard': return renderDashboard();
      case 'socios': return renderSocios();
      case 'pagos': return renderPagos();
      case 'reportes': return renderReportes();
      case 'configuracion': return renderConfiguracion();
      default: return renderDashboard();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Header */}
      <div className="bg-white shadow-lg border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Centro de Jubilados
              </h1>
              <p className="text-gray-600 mt-1">Sistema de Control de Cuotas y Socios</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-500">Fecha actual</p>
              <p className="text-lg font-semibold text-gray-900">{new Date().toLocaleDateString('es-AR')}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:w-64 flex-shrink-0">
            <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-4">
              <nav className="space-y-2">
                {menuItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveSection(item.id)}
                    className={`w-full flex items-center px-4 py-3 text-left rounded-lg transition-all ${
                      activeSection === item.id
                        ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg transform scale-105'
                        : 'text-gray-700 hover:bg-gradient-to-r hover:from-gray-50 hover:to-gray-100 hover:transform hover:scale-105'
                    }`}
                  >
                    <item.icon className={`h-5 w-5 mr-3 ${activeSection === item.id ? 'text-white' : item.color}`} />
                    <span className="font-medium">{item.label}</span>
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {renderContent()}
          </div>
        </div>
      </div>

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="px-6 py-4 border-b border-gray-200 bg-gradient-to-r from-indigo-500 to-purple-600">
              <h3 className="text-lg font-medium text-white">
                {editingSocio ? 'Editar Socio' : 'Nuevo Socio'}
              </h3>
            </div>
            
            <div className="px-6 py-4 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nombre Completo
                </label>
                <input
                  type="text"
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  value={formData.nombre}
                  onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  DNI
                </label>
                <input
                  type="text"
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  value={formData.dni}
                  onChange={(e) => setFormData({ ...formData, dni: e.target.value })}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Teléfono
                </label>
                <input
                  type="tel"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  value={formData.telefono}
                  onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Fecha de Ingreso
                </label>
                <input
                  type="date"
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  value={formData.fechaIngreso}
                  onChange={(e) => setFormData({ ...formData, fechaIngreso: e.target.value })}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Cuota Mensual
                </label>
                <input
                  type="number"
                  required
                  min="0"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  value={formData.cuotaMensual}
                  onChange={(e) => setFormData({ ...formData, cuotaMensual: parseInt(e.target.value) || 0 })}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Último Pago
                </label>
                <input
                  type="date"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  value={formData.ultimoPago}
                  onChange={(e) => setFormData({ ...formData, ultimoPago: e.target.value })}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Estado
                </label>
                <select
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  value={formData.estado}
                  onChange={(e) => setFormData({ ...formData, estado: e.target.value })}
                >
                  <option value="Al día">Al día</option>
                  <option value="Atrasado">Atrasado</option>
                  <option value="Exento">Exento</option>
                </select>
              </div>
              
              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setModalOpen(false);
                    setEditingSocio(null);
                    resetForm();
                  }}
                  className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-lg hover:from-indigo-600 hover:to-purple-700 transition-all transform hover:scale-105"
                >
                  {editingSocio ? 'Actualizar' : 'Crear'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CentroJubiladosCRUD;
import { useEffect, useState } from "react";
import api from "../api/apiClient";
import { Button, Table } from "react-bootstrap";
import ModalIndicios from "../components/modals/ModalIndicios";
import ModalRechazoExpediente from "../components/modals/ModalRechazoExpediente";

export default function ExpedientesRevision() {
  const [expedientes, setExpedientes] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modal indicios
  const [showIndiciosModal, setShowIndiciosModal] = useState(false);
  const [selectedExpediente, setSelectedExpediente] = useState(null);
  const [indicios, setIndicios] = useState([]);

  // Modal rechazo
  const [showRechazoModal, setShowRechazoModal] = useState(false);

  // Cargar expedientes registrados (estado_id = 2)
  const fetchExpedientes = async () => {
    try {
      const res = await api.get("/expedientes?estado_id=2");
      setExpedientes(res.data);
    } catch (err) {
      console.error("Error cargando expedientes:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExpedientes();
  }, []);

  // Ver indicios
  const handleVerIndicios = async (exp) => {
    setSelectedExpediente(exp);

    try {
      const res = await api.get(`/indicios/expediente/${exp.id}`);
      setIndicios(res.data);
    } catch {
      setIndicios([]);
    }

    setShowIndiciosModal(true);
  };

  // Aprobar expediente
  const handleAprobar = async (expedienteId) => {
    const confirmar = window.confirm("¿Aprobar expediente?");
    if (!confirmar) return;

    try {
      await api.patch(`/expedientes/${expedienteId}`, {
        estado_id: 3, // Aprobado
      });

      fetchExpedientes();
      alert("Expediente aprobado correctamente.");
    } catch (err) {
      console.error(err);
      alert("Error al aprobar expediente.");
    }
  };

  // Abrir modal de rechazo
  const handleRechazar = (exp) => {
    setSelectedExpediente(exp);
    setShowRechazoModal(true);
  };

  return (
    <div className="container">
      <h2>Expedientes para Revisión</h2>

      {loading ? (
        <p>Cargando...</p>
      ) : (
        <Table striped bordered hover>
          <thead>
            <tr>
              <th>Número</th>
              <th>Fecha Registro</th>
              <th>Área</th>
              <th>Usuario</th>
              <th>Indicios</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {expedientes.map((exp) => (
              <tr key={exp.id}>
                <td>{exp.numero_expediente}</td>
                <td>{new Date(exp.fecha_registro).toLocaleDateString()}</td>
                <td>{exp.area}</td>
                <td>{exp.usuario_registro}</td>

                <td>
                  <Button
                    variant="info"
                    size="sm"
                    onClick={() => handleVerIndicios(exp)}
                  >
                    Ver Indicios
                  </Button>
                </td>

                <td>
                  {/* Botón Aprobar */}
                  <Button
                    variant="success"
                    size="sm"
                    className="me-2"
                    onClick={() => handleAprobar(exp.id)}
                  >
                    Aprobar
                  </Button>

                  {/* Botón Rechazar */}
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => handleRechazar(exp)}
                  >
                    Rechazar
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}

      {/* Modal Indicios */}
      <ModalIndicios
        show={showIndiciosModal}
        onHide={() => setShowIndiciosModal(false)}
        expediente={selectedExpediente}
        indicios={indicios}
      />

      {/* Modal Rechazo */}
      <ModalRechazoExpediente
        show={showRechazoModal}
        onHide={() => setShowRechazoModal(false)}
        expediente={selectedExpediente}
        onSuccess={fetchExpedientes}
      />
    </div>
  );
}

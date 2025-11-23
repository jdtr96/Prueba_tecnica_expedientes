import { useEffect, useState } from "react";
import api from "../api/apiClient";
import { Button, Table } from "react-bootstrap";
import { useAuthStore } from "../context/authStore";

import ModalNuevoExpediente from "../components/modals/ModalNuevoExpediente";
import ModalIndicios from "../components/modals/ModalIndicios";
import ModalNuevoIndicio from "../components/modals/ModalNuevoIndicio";

export default function Expedientes() {
  const usuario = useAuthStore((state) => state.user);

  const [expedientes, setExpedientes] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showExpModal, setShowExpModal] = useState(false);

  const [showIndiciosModal, setShowIndiciosModal] = useState(false);
  const [selectedExpediente, setSelectedExpediente] = useState(null);
  const [indicios, setIndicios] = useState([]);

  const [showIndicioModal, setShowIndicioModal] = useState(false);

  // Cargar expedientes
  const fetchExpedientes = async () => {
    try {
      const res = await api.get("/expedientes");
      setExpedientes(res.data);
    } catch (err) {
      console.error("Error:", err);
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

  // Guardar expediente
  const handleSaveExpediente = async (form) => {
    await api.post("/expedientes", form);
    setShowExpModal(false);
    fetchExpedientes();
  };

  // Guardar indicio
  const handleSaveIndicio = async (form) => {
    await api.post("/indicios", form);
    setShowIndicioModal(false);
    handleVerIndicios(selectedExpediente); 
  };

  const handleRegistrarExpediente = async (expedienteId) => {
    try {
        await api.patch(`/expedientes/${expedienteId}`, {
            estado_id: 2 
        });

        fetchExpedientes(); 
    } catch (err) {
        console.error("Error cambiando estado:", err);
    }
    };

  return (
    <div className="container">
      <h2>Expedientes</h2>

      <Button className="mb-3" onClick={() => setShowExpModal(true)}>
        Agregar Expediente
      </Button>

      {loading ? (
        <p>Cargando...</p>
      ) : (
        <Table striped bordered hover>
          <thead>
            <tr>
              <th>No.</th>
              <th>Fecha Registro</th>
              <th>Área</th>
              <th>Estado</th>
              <th>Usuario</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {expedientes.map((exp) => (
              <tr key={exp.id}>
                <td>{exp.numero_expediente}</td>
                <td>{new Date(exp.fecha_registro).toLocaleDateString()}</td>
                <td>{exp.area}</td>
                <td>{exp.estado}</td>
                <td>{exp.usuario_registro}</td>

                <td>
                  <Button size="sm" variant="info" onClick={() => handleVerIndicios(exp)}>
                    Ver Indicios
                  </Button>{" "}

                  {exp.estado.toLowerCase() === "creado" && (
                    <Button
                      size="sm"
                      variant="success"
                      onClick={() => {
                        setSelectedExpediente(exp);
                        setShowIndicioModal(true);
                      }}
                    >
                      Agregar Indicio
                    </Button>
                  )}

                  {exp.estado.toLowerCase() === "creado" && (
                    <Button
                        size="sm"
                        variant="warning"
                        className="ms-2"
                        onClick={() => handleRegistrarExpediente(exp.id)}
                    >
                        Finalizar / Registrar
                    </Button>
                    )}
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}

      {/* Modales */}
      <ModalNuevoExpediente
        show={showExpModal}
        onHide={() => setShowExpModal(false)}
        onSave={handleSaveExpediente}
        usuarioId={usuario?.id}
      />

      <ModalIndicios
        show={showIndiciosModal}
        onHide={() => setShowIndiciosModal(false)}
        expediente={selectedExpediente}
        indicios={indicios}
      />

      <ModalNuevoIndicio
        show={showIndicioModal}
        onHide={() => setShowIndicioModal(false)}
        expedienteId={selectedExpediente?.id}
        usuarioId={usuario?.id}
        onSave={handleSaveIndicio}
      />
    </div>
  );
}

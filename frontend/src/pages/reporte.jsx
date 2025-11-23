import { useEffect, useState } from "react";
import api from "../api/apiClient";
import { Button, Table, Form } from "react-bootstrap";

export default function ExpedientesReporte() {
  const [expedientes, setExpedientes] = useState([]);
  const [loading, setLoading] = useState(false);

  const [filtros, setFiltros] = useState({
    estado_id: "",
    fecha_registro: "",
  });

  const estados = [
    { id: 1, nombre: "Creado" },
    { id: 2, nombre: "Registrado" },
    { id: 3, nombre: "Aprobado" },
    { id: 5, nombre: "Rechazado" },
  ];

  const fetchExpedientes = async () => {
    setLoading(true);
    try {
      const res = await api.get("/expedientes");
      setExpedientes(res.data);
    } catch (err) {
      console.error("Error:", err);
    } finally {
      setLoading(false);
    }
  };

  const buscarExpedientes = async () => {
    setLoading(true);

    let query = "/expedientes?";
    const params = [];

    if (filtros.estado_id) {
      params.push(`estado_id=${filtros.estado_id}`);
    }

    if (filtros.fecha_registro) {
      params.push(`fecha_registro=${filtros.fecha_registro}`);
    }

    const url = params.length > 0 ? query + params.join("&") : "/expedientes";

    try {
      const res = await api.get(url);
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

  const limpiarFiltros = () => {
    setFiltros({ estado_id: "", fecha_registro: "" });
    fetchExpedientes();
  };

  return (
    <div className="container">
      <h2>Reporte de Expedientes</h2>

      {/* Filtros */}
      <div className="card p-3 mb-4">
        <h5>Filtros</h5>

        <div className="row">

          <div className="col-md-4">
            <Form.Group className="mb-3">
              <Form.Label>Estado</Form.Label>
              <Form.Select
                value={filtros.estado_id}
                onChange={(e) =>
                  setFiltros({ ...filtros, estado_id: e.target.value })
                }
              >
                <option value="">-- Todos --</option>
                {estados.map((e) => (
                  <option key={e.id} value={e.id}>
                    {e.nombre}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>
          </div>

          <div className="col-md-4">
            <Form.Group className="mb-3">
              <Form.Label>Fecha de Registro</Form.Label>
              <Form.Control
                type="date"
                value={filtros.fecha_registro}
                onChange={(e) =>
                  setFiltros({ ...filtros, fecha_registro: e.target.value })
                }
              />
            </Form.Group>
          </div>

        </div>

        <div className="d-flex gap-2 mt-2">
          <Button variant="primary" onClick={buscarExpedientes}>
            Buscar
          </Button>
          <Button variant="secondary" onClick={limpiarFiltros}>
            Limpiar
          </Button>
        </div>
      </div>

      {/* Resultados */}
      {loading ? (
        <p>Cargando...</p>
      ) : (
        <Table striped bordered hover>
          <thead>
            <tr>
              <th>No. Expediente</th>
              <th>Fecha Registro</th>
              <th>Área</th>
              <th>Usuario</th>
              <th>Estado</th>
              <th>Justificación</th>
            </tr>
          </thead>

          <tbody>
            {expedientes.map((e) => (
              <tr key={e.id}>
                <td>{e.numero_expediente}</td>
                <td>{new Date(e.fecha_registro).toLocaleDateString()}</td>
                <td>{e.area}</td>
                <td>{e.usuario_registro}</td>
                <td>{e.estado}</td>
                <td>{e.justificacion}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </div>
  );
}

import { Modal, Form, Button } from "react-bootstrap";
import { useState, useEffect } from "react";

export default function ModalNuevoExpediente({ show, onHide, onSave, usuarioId }) {
  const [form, setForm] = useState({
    numero_expediente: "",
    area: "",
    estado_id: 1,
    fecha_apertura: "",
    usuario_registro_id: usuarioId,
  });

  // Cuando se abre el modal, inicializa la fecha actual
  useEffect(() => {
    if (show) {
      setForm((prev) => ({
        ...prev,
        fecha_apertura: new Date().toISOString().split("T")[0],
        usuario_registro_id: usuarioId,
      }));
    }
  }, [show, usuarioId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await onSave(form);
  };

  return (
    <Modal show={show} onHide={onHide} centered>
      <Modal.Header closeButton>
        <Modal.Title>Crear Expediente</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <Form onSubmit={handleSubmit}>

          {/* Número de expediente */}
          <Form.Group className="mb-3">
            <Form.Label>Número de Expediente</Form.Label>
            <Form.Control
              type="text"
              placeholder="Ej: 1234P"
              value={form.numero_expediente}
              onChange={(e) =>
                setForm({ ...form, numero_expediente: e.target.value })
              }
              required
            />
          </Form.Group>

          {/* Fecha de registro / apertura */}
          <Form.Group className="mb-3">
            <Form.Label>Fecha de Registro</Form.Label>
            <Form.Control
              type="date"
              value={form.fecha_apertura}
              onChange={(e) =>
                setForm({ ...form, fecha_apertura: e.target.value })
              }
              required
            />
          </Form.Group>

          {/* Área */}
          <Form.Group className="mb-3">
            <Form.Label>Área</Form.Label>
            <Form.Control
              type="text"
              placeholder="Ej: Área 1"
              value={form.area}
              onChange={(e) => setForm({ ...form, area: e.target.value })}
              required
            />
          </Form.Group>

          <div className="d-flex justify-content-end gap-2 mt-3">

            <Button variant="secondary" onClick={onHide}>
              Cancelar
            </Button>

            <Button variant="primary" type="submit">
              Crear Expediente
            </Button>

          </div>
        </Form>
      </Modal.Body>
    </Modal>
  );
}

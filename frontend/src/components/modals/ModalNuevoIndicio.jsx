import { Modal, Form, Button } from "react-bootstrap";
import { useState } from "react";

export default function ModalNuevoIndicio({
  show,
  onHide,
  expedienteId,
  usuarioId,
  onSave
}) {
  const [form, setForm] = useState({
    descripcion: "",
    color: "",
    tamaño: "",
    peso: "",
    ubicacion: "",
    expediente_id: expedienteId,
    usuario_registro_id: usuarioId,
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { ...form, expediente_id: expedienteId };
    await onSave(payload);
    setForm({ ...form, descripcion: "", color: "", tamaño: "", peso: "", ubicacion: "" });
  };

  return (
    <Modal show={show} onHide={onHide}>
      <Modal.Header closeButton>
        <Modal.Title>Agregar Indicio</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <Form onSubmit={handleSubmit}>
          
          <Form.Group className="mb-3">
            <Form.Label>Descripción</Form.Label>
            <Form.Control
              value={form.descripcion}
              onChange={(e) =>
                setForm({ ...form, descripcion: e.target.value })
              }
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Color</Form.Label>
            <Form.Control
              value={form.color}
              onChange={(e) => setForm({ ...form, color: e.target.value })}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Tamaño</Form.Label>
            <Form.Control
              value={form.tamaño}
              onChange={(e) => setForm({ ...form, tamaño: e.target.value })}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Peso</Form.Label>
            <Form.Control
              value={form.peso}
              onChange={(e) => setForm({ ...form, peso: e.target.value })}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Ubicación</Form.Label>
            <Form.Control
              value={form.ubicacion}
              onChange={(e) => setForm({ ...form, ubicacion: e.target.value })}
            />
          </Form.Group>

          <Button type="submit">Guardar Indicio</Button>
        </Form>
      </Modal.Body>
    </Modal>
  );
}

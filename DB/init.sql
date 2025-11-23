------------------------------------------------------------
-- CREAR BASE DE DATOS
------------------------------------------------------------
CREATE DATABASE bd_evidencias;
GO

USE bd_evidencias;
GO

------------------------------------------------------------
-- TABLA USUARIOS
------------------------------------------------------------
CREATE TABLE usuarios (
    id INT IDENTITY PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    nombre VARCHAR(100),
    activo BIT DEFAULT 1,
    creado_en DATETIME DEFAULT GETDATE()
);
GO

------------------------------------------------------------
-- TABLA ROLES
------------------------------------------------------------
CREATE TABLE roles (
    id INT IDENTITY PRIMARY KEY,
    nombre VARCHAR(50) UNIQUE NOT NULL,
    descripcion VARCHAR(255)
);
GO

------------------------------------------------------------
-- TABLA USUARIOS_ROLES
------------------------------------------------------------
CREATE TABLE usuarios_roles (
    id INT IDENTITY PRIMARY KEY,
    user_id INT NOT NULL,
    role_id INT NOT NULL,
    FOREIGN KEY (user_id) REFERENCES usuarios(id),
    FOREIGN KEY (role_id) REFERENCES roles(id)
);
GO

------------------------------------------------------------
-- TABLA EXPEDIENTE_ESTADOS
------------------------------------------------------------
CREATE TABLE expediente_estados (
    id INT IDENTITY PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL,
    descripcion VARCHAR(255)
);
GO

------------------------------------------------------------
-- TABLA EXPEDIENTES
------------------------------------------------------------
CREATE TABLE expedientes (
    id INT IDENTITY PRIMARY KEY,
    numero_expediente VARCHAR(50) NOT NULL UNIQUE,
    fecha_registro DATETIME DEFAULT GETDATE(),
    usuario_registro_id INT NOT NULL,
    area VARCHAR(50) NOT NULL,
    estado_id INT NOT NULL,
    fecha_apertura DATETIME,
    fecha_cierre DATETIME,
    justificacion VARCHAR(500),

    FOREIGN KEY (usuario_registro_id) REFERENCES usuarios(id),
    FOREIGN KEY (estado_id) REFERENCES expediente_estados(id)
);
GO

------------------------------------------------------------
-- TABLA INDICIOS
------------------------------------------------------------
CREATE TABLE indicios (
    id INT IDENTITY PRIMARY KEY,
    descripcion VARCHAR(255) NOT NULL,
    color VARCHAR(50),
    tamaño VARCHAR(50),
    peso VARCHAR(50),
    ubicacion VARCHAR(255),
    usuario_registro_id INT NOT NULL,
    fecha_registro DATETIME DEFAULT GETDATE(),
    expediente_id INT NOT NULL,

    FOREIGN KEY (usuario_registro_id) REFERENCES usuarios(id),
    FOREIGN KEY (expediente_id) REFERENCES expedientes(id)
);
GO

------------------------------------------------------------
-- SP: CREAR EXPEDIENTE
------------------------------------------------------------
CREATE PROCEDURE sp_crear_expediente
    @numero_expediente VARCHAR(50),
    @usuario_registro_id INT,
    @area VARCHAR(50),
    @estado_id INT,
    @fecha_apertura DATETIME = NULL,
    @fecha_cierre DATETIME = NULL,
    @justificacion VARCHAR(500) = NULL
AS
BEGIN
    INSERT INTO expedientes (
        numero_expediente,
        usuario_registro_id,
        area,
        estado_id,
        fecha_apertura,
        fecha_cierre,
        justificacion
    )
    VALUES (
        @numero_expediente,
        @usuario_registro_id,
        @area,
        @estado_id,
        @fecha_apertura,
        @fecha_cierre,
        @justificacion
    );

    SELECT SCOPE_IDENTITY() AS nuevo_id;
END;
GO

------------------------------------------------------------
-- SP: OBTENER EXPEDIENTE POR ID
------------------------------------------------------------
CREATE PROCEDURE sp_obtener_expediente
    @id INT
AS
BEGIN
    SELECT * FROM expedientes
    WHERE id = @id;
END;
GO

------------------------------------------------------------
-- SP: ACTUALIZAR EXPEDIENTE
------------------------------------------------------------
CREATE PROCEDURE sp_actualizar_expediente
    @id INT,
    @area VARCHAR(50),
    @estado_id INT,
    @fecha_apertura DATETIME = NULL,
    @fecha_cierre DATETIME = NULL,
    @justificacion VARCHAR(500) = NULL
AS
BEGIN
    UPDATE expedientes
    SET 
        area = @area,
        estado_id = @estado_id,
        fecha_apertura = @fecha_apertura,
        fecha_cierre = @fecha_cierre,
        justificacion = @justificacion
    WHERE id = @id;

    SELECT * FROM expedientes WHERE id = @id;
END;
GO

------------------------------------------------------------
-- SP: ACTUALIZAR SOLO EL ESTADO
------------------------------------------------------------
CREATE PROCEDURE sp_actualizar_estado_expediente
    @id INT,
    @estado_id INT,
    @justificacion VARCHAR(500) = NULL
AS
BEGIN
    UPDATE expedientes
    SET 
        estado_id = @estado_id,
        justificacion = @justificacion
    WHERE id = @id;

    SELECT * FROM expedientes WHERE id = @id;
END;
GO

------------------------------------------------------------
-- SP: LISTAR EXPEDIENTES
------------------------------------------------------------
CREATE PROCEDURE sp_listar_expedientes
AS
BEGIN
    SELECT e.id,
           e.numero_expediente,
           e.fecha_registro,
           e.area,
           e.justificacion,
           es.nombre AS estado,
           u.username AS usuario_registro
    FROM expedientes e
    INNER JOIN expediente_estados es ON e.estado_id = es.id
    INNER JOIN usuarios u ON e.usuario_registro_id = u.id
    ORDER BY e.fecha_registro DESC;
END;
GO

------------------------------------------------------------
-- SP: FILTRAR EXPEDIENTES
------------------------------------------------------------
CREATE PROCEDURE sp_filtrar_expedientes
    @estado_id INT = NULL,
    @fecha_registro DATE = NULL
AS
BEGIN
    SELECT 
        e.id,
        e.numero_expediente,
        e.fecha_registro,
        e.area,
        e.justificacion,
        es.nombre AS estado,
        u.username AS usuario_registro
    FROM expedientes e
    INNER JOIN expediente_estados es ON e.estado_id = es.id
    INNER JOIN usuarios u ON e.usuario_registro_id = u.id
    WHERE 
        (@estado_id IS NULL OR e.estado_id = @estado_id)
        AND (@fecha_registro IS NULL OR CAST(e.fecha_registro AS DATE) = @fecha_registro)
    ORDER BY e.fecha_registro DESC;
END;
GO

------------------------------------------------------------
-- SP: CREAR INDICIO
------------------------------------------------------------
CREATE PROCEDURE sp_crear_indicio
    @descripcion VARCHAR(255),
    @color VARCHAR(50),
    @tamaño VARCHAR(50),
    @peso VARCHAR(50),
    @ubicacion VARCHAR(255),
    @usuario_registro_id INT,
    @expediente_id INT
AS
BEGIN
    INSERT INTO indicios (
        descripcion,
        color,
        tamaño,
        peso,
        ubicacion,
        usuario_registro_id,
        expediente_id
    )
    VALUES (
        @descripcion,
        @color,
        @tamaño,
        @peso,
        @ubicacion,
        @usuario_registro_id,
        @expediente_id
    );

    SELECT SCOPE_IDENTITY() AS nuevo_id;
END;
GO

------------------------------------------------------------
-- SP: ACTUALIZAR INDICIO
------------------------------------------------------------
CREATE PROCEDURE sp_actualizar_indicio
    @id INT,
    @descripcion VARCHAR(255),
    @color VARCHAR(50),
    @tamaño VARCHAR(50),
    @peso VARCHAR(50),
    @ubicacion VARCHAR(255)
AS
BEGIN
    UPDATE indicios
    SET 
        descripcion = @descripcion,
        color = @color,
        tamaño = @tamaño,
        peso = @peso,
        ubicacion = @ubicacion
    WHERE id = @id;

    SELECT * FROM indicios WHERE id = @id;
END;
GO

------------------------------------------------------------
-- SP: INDICIOS POR EXPEDIENTE
------------------------------------------------------------
CREATE PROCEDURE sp_indicios_por_expediente
    @expediente_id INT
AS
BEGIN
    SELECT i.*,
           u.username AS usuario_registro
    FROM indicios i
    INNER JOIN usuarios u ON i.usuario_registro_id = u.id
    WHERE i.expediente_id = @expediente_id
    ORDER BY i.fecha_registro DESC;
END;
GO

------------------------------------------------------------
-- SP: OBTENER INDICIO POR ID
------------------------------------------------------------
CREATE PROCEDURE sp_obtener_indicio_por_id
    @id INT
AS
BEGIN
    SELECT i.*,
           u.username AS usuario_registro
    FROM indicios i
    INNER JOIN usuarios u ON i.usuario_registro_id = u.id
    WHERE i.id = @id;
END;
GO

------------------------------------------------------------
-- SP: CREAR ESTADO
------------------------------------------------------------
CREATE PROCEDURE sp_crear_expediente_estado
    @nombre VARCHAR(50),
    @descripcion VARCHAR(255) = NULL
AS
BEGIN
    INSERT INTO expediente_estados (nombre, descripcion)
    VALUES (@nombre, @descripcion);

    SELECT SCOPE_IDENTITY() AS nuevo_id;
END;
GO

------------------------------------------------------------
-- SP: ACTUALIZAR ESTADO
------------------------------------------------------------
CREATE PROCEDURE sp_actualizar_expediente_estado
    @id INT,
    @nombre VARCHAR(50),
    @descripcion VARCHAR(255) = NULL
AS
BEGIN
    UPDATE expediente_estados
    SET 
        nombre = @nombre,
        descripcion = @descripcion
    WHERE id = @id;

    SELECT * FROM expediente_estados WHERE id = @id;
END;
GO

------------------------------------------------------------
-- SP: ELIMINAR ESTADO
------------------------------------------------------------
CREATE PROCEDURE sp_eliminar_expediente_estado
    @id INT
AS
BEGIN
    IF EXISTS (SELECT 1 FROM expedientes WHERE estado_id = @id)
    BEGIN
        RAISERROR ('No se puede eliminar el estado porque está siendo usado.', 16, 1);
        RETURN;
    END

    DELETE FROM expediente_estados WHERE id = @id;
END;
GO

------------------------------------------------------------
-- SP: OBTENER ESTADO POR ID
------------------------------------------------------------
CREATE PROCEDURE sp_obtener_expediente_estado_por_id
    @id INT
AS
BEGIN
    SELECT * FROM expediente_estados WHERE id = @id;
END;
GO

------------------------------------------------------------
-- SP: LISTAR ESTADOS
------------------------------------------------------------
CREATE PROCEDURE sp_listar_expediente_estados
AS
BEGIN
    SELECT * FROM expediente_estados ORDER BY nombre;
END;
GO

------------------------------------------------------------
-- SP: CREAR USUARIO
------------------------------------------------------------
CREATE PROCEDURE sp_crear_usuario
    @username VARCHAR(50),
    @password_hash VARCHAR(255),
    @nombre VARCHAR(100) = NULL,
    @activo BIT = 1
AS
BEGIN
    INSERT INTO usuarios (username, password_hash, nombre, activo)
    VALUES (@username, @password_hash, @nombre, @activo);

    SELECT SCOPE_IDENTITY() AS nuevo_id;
END;
GO

------------------------------------------------------------
-- SP: ACTUALIZAR USUARIO
------------------------------------------------------------
CREATE PROCEDURE sp_actualizar_usuario
    @id INT,
    @username VARCHAR(50),
    @nombre VARCHAR(100),
    @activo BIT
AS
BEGIN
    UPDATE usuarios
    SET 
        username = @username,
        nombre = @nombre,
        activo = @activo
    WHERE id = @id;

    SELECT * FROM usuarios WHERE id = @id;
END;
GO

------------------------------------------------------------
-- SP: ACTUALIZAR PASSWORD
------------------------------------------------------------
CREATE PROCEDURE sp_actualizar_usuario_password
    @id INT,
    @password_hash VARCHAR(255)
AS
BEGIN
    UPDATE usuarios
    SET password_hash = @password_hash
    WHERE id = @id;

    SELECT id, username FROM usuarios WHERE id = @id;
END;
GO

------------------------------------------------------------
-- SP: OBTENER USUARIO POR ID
------------------------------------------------------------
CREATE PROCEDURE sp_obtener_usuario_por_id
    @id INT
AS
BEGIN
    SELECT * FROM usuarios WHERE id = @id;
END;
GO

------------------------------------------------------------
-- SP: LISTAR USUARIOS
------------------------------------------------------------
CREATE PROCEDURE sp_listar_usuarios
AS
BEGIN
    SELECT id, username, nombre, activo, creado_en
    FROM usuarios
    ORDER BY username;
END;
GO

------------------------------------------------------------
-- SP: CREAR ROL
------------------------------------------------------------
CREATE PROCEDURE sp_crear_rol
    @nombre VARCHAR(50),
    @descripcion VARCHAR(255) = NULL
AS
BEGIN
    INSERT INTO roles (nombre, descripcion)
    VALUES (@nombre, @descripcion);

    SELECT SCOPE_IDENTITY() AS nuevo_id;
END;
GO

------------------------------------------------------------
-- SP: ACTUALIZAR ROL
------------------------------------------------------------
CREATE PROCEDURE sp_actualizar_rol
    @id INT,
    @nombre VARCHAR(50),
    @descripcion VARCHAR(255) = NULL
AS
BEGIN
    UPDATE roles
    SET 
        nombre = @nombre,
        descripcion = @descripcion
    WHERE id = @id;

    SELECT * FROM roles WHERE id = @id;
END;
GO

------------------------------------------------------------
-- SP: ELIMINAR ROL
------------------------------------------------------------
CREATE PROCEDURE sp_eliminar_rol
    @id INT
AS
BEGIN
    IF EXISTS (SELECT 1 FROM usuarios_roles WHERE role_id = @id)
    BEGIN
        RAISERROR ('El rol está asignado a usuarios.', 16, 1);
        RETURN;
    END

    DELETE FROM roles WHERE id = @id;
END;
GO

------------------------------------------------------------
-- SP: OBTENER ROL POR ID
------------------------------------------------------------
CREATE PROCEDURE sp_obtener_rol_por_id
    @id INT
AS
BEGIN
    SELECT * FROM roles WHERE id = @id;
END;
GO

------------------------------------------------------------
-- SP: LISTAR ROLES
------------------------------------------------------------
CREATE PROCEDURE sp_listar_roles
AS
BEGIN
    SELECT * FROM roles ORDER BY nombre;
END;
GO

------------------------------------------------------------
-- SP: ASIGNAR ROL
------------------------------------------------------------
CREATE PROCEDURE sp_asignar_rol_a_usuario
    @user_id INT,
    @role_id INT
AS
BEGIN
    IF EXISTS (
        SELECT 1 FROM usuarios_roles 
        WHERE user_id = @user_id AND role_id = @role_id
    )
    BEGIN
        RAISERROR ('El usuario ya tiene este rol.', 16, 1);
        RETURN;
    END

    INSERT INTO usuarios_roles (user_id, role_id)
    VALUES (@user_id, @role_id);

    SELECT SCOPE_IDENTITY() AS nuevo_id;
END;
GO

------------------------------------------------------------
-- SP: ELIMINAR ROL DE USUARIO
------------------------------------------------------------
CREATE PROCEDURE sp_eliminar_rol_de_usuario
    @id INT
AS
BEGIN
    DELETE FROM usuarios_roles WHERE id = @id;
END;
GO

------------------------------------------------------------
-- SP: ROLES POR USUARIO
------------------------------------------------------------
CREATE PROCEDURE sp_roles_por_usuario
    @user_id INT
AS
BEGIN
    SELECT 
        ur.id,
        r.id AS role_id,
        r.nombre,
        r.descripcion
    FROM usuarios_roles ur
    INNER JOIN roles r ON ur.role_id = r.id
    WHERE ur.user_id = @user_id;
END;
GO

------------------------------------------------------------
-- SP: USUARIOS POR ROL
------------------------------------------------------------
CREATE PROCEDURE sp_usuarios_por_rol
    @role_id INT
AS
BEGIN
    SELECT 
        ur.id,
        u.id AS user_id,
        u.username,
        u.nombre
    FROM usuarios_roles ur
    INNER JOIN usuarios u ON ur.user_id = u.id
    WHERE ur.role_id = @role_id;
END;
GO

------------------------------------------------------------
-- SP: LOGIN USUARIO
------------------------------------------------------------
CREATE PROCEDURE sp_login_usuario
    @username VARCHAR(50)
AS
BEGIN
    SET NOCOUNT ON;

    IF NOT EXISTS (SELECT 1 FROM usuarios WHERE username = @username AND activo = 1)
    BEGIN
        SELECT 0 AS exito, 'Usuario no encontrado o inactivo' AS mensaje;
        RETURN;
    END

    SELECT 
        u.id AS user_id,
        u.username,
        u.password_hash,
        u.nombre,
        u.activo,
        u.creado_en
    FROM usuarios u
    WHERE u.username = @username;

    SELECT 
        r.id AS role_id,
        r.nombre AS rol_nombre,
        r.descripcion
    FROM roles r
    INNER JOIN usuarios_roles ur ON ur.role_id = r.id
    INNER JOIN usuarios u ON u.id = ur.user_id
    WHERE u.username = @username;
END;
GO

------------------------------------------------------------
-- INSERTAR ESTADOS BASE
------------------------------------------------------------
INSERT INTO expediente_estados (nombre, descripcion) VALUES
('Creado', 'Expediente recién creado'),
('Registrado', 'Expediente con indicios completos'),
('Aprobado', 'Expediente aprobado'),
('EstadoPrueba', 'Expediente Prueba'),
('Rechazado', 'Expediente rechazado');
GO

------------------------------------------------------------
-- INSERTAR ROLES BASICOS
------------------------------------------------------------
INSERT INTO roles (nombre, descripcion) VALUES
('Admin', 'Acceso total al sistema'),
('Coordinador', 'Usuario que aprobará los expedientes'),
('TecnicoPrueba', 'Usuario que registrará los expedientes'),
('Reportes', 'Usuario que podrá ver los reportes');
GO

------------------------------------------------------------
-- CREAR USUARIO ADMIN INICIAL
------------------------------------------------------------
INSERT INTO usuarios (username, password_hash, nombre, activo) VALUES 
('admin', '$2a$12$gj7BvDvYKwNMbdCQ2PRpqeCtYfD64OCSNqu7Ch9XKUYJmO8xZqdke', 'Administrador del sistema', 1),
('PruebaActualizar', '$2b$10$bWGMmnPdlmXKp6i0ia/qvuG6mkzid2qWHWB2Ds2GvcOEa9WGAl6H.', 'PruebaNombre', 1),
('UserTecnico', '$2b$10$XI6ftKzOImsdzDvUY1GTb./gZa38lFlpsgjfuTgqtyxwB/QkKoenq', 'Usuario Tecnico', 1),
('UserCordinador', '$2b$10$3G1En7lQqSSwzha.MVjQ5OcbQNOo0X8c/O7TmhNdxYQ/BC2k6b6S.', 'Usuario Cordinador', 1),
('UserReporte', '$2b$10$D2w9ZM64NDTNt7jnfnkJzeZl3q4K4KmnWWP19XS0vdStAbCg3hvsm', 'Usuario Reporte', 1);
GO

------------------------------------------------------------
-- ASIGNAR ROL ADMIN AL USUARIO ADMIN
------------------------------------------------------------
INSERT INTO usuarios_roles (user_id, role_id)
SELECT u.id, r.id
FROM usuarios u, roles r
WHERE u.username = 'admin' AND r.nombre = 'Admin';
GO

INSERT INTO usuarios_roles (user_id, role_id)
SELECT u.id, r.id
FROM usuarios u, roles r
WHERE u.username = 'UserTecnico' AND r.nombre = 'TecnicoPrueba';
GO

INSERT INTO usuarios_roles (user_id, role_id)
SELECT u.id, r.id
FROM usuarios u, roles r
WHERE u.username = 'UserCordinador' AND r.nombre = 'Coordinador';
GO

INSERT INTO usuarios_roles (user_id, role_id)
SELECT u.id, r.id
FROM usuarios u, roles r
WHERE u.username = 'UserReporte' AND r.nombre = 'Reportes';
GO
# Prompts iniciales para la funcionalidad "Añadir Candidato"

## 1) Descripción del ejercicio
Implementar la funcionalidad de “Añadir Candidato” en un sistema ATS, cubriendo modelo de datos en Prisma, API REST en Express/Prisma y frontend en React con formulario, validación y subida de CV.

## 2) Prompts principales utilizados

### Prompt 1: Modelo de datos (Prisma)
```
Necesito implementar el TICKET 1 del sistema ATS: Modelo de Datos.

Tareas:
1. Modificar backend/prisma/schema.prisma añadiendo el modelo Candidate con estos campos:
   - id (autoincrement)
   - firstName (required)
   - lastName (required)  
   - email (unique, required)
   - phone (optional)
   - address (optional)
   - education (Json, optional)
   - workExperience (Json, optional)
   - cvFilePath (optional)
   - cvFileName (optional)
   - createdAt (default now)
   - updatedAt (auto)

2. NO ejecutes las migraciones aún, solo modifica el schema.

Muéstrame el schema.prisma completo modificado.
```

### Prompt 2: Backend API (Express + Prisma)
```
Necesito implementar el TICKET 2: API REST para crear candidatos.

Contexto:
- El modelo Candidate ya existe en prisma/schema.prisma
- Backend usa Express + TypeScript + Prisma

Tareas:
1. Instalar dependencias: multer (para archivos) y express-validator (para validación)
2. Crear esta estructura de carpetas en backend/src/:
   - routes/candidateRoutes.ts
   - controllers/candidateController.ts
   - services/candidateService.ts
   - validators/candidateValidator.ts
   - middleware/uploadMiddleware.ts

3. Implementar endpoint POST /api/candidates que:
   - Reciba: firstName, lastName, email (requeridos), phone, address, education, workExperience (opcionales)
   - Permita subir archivo CV (PDF/DOCX, max 5MB)
   - Valide los campos
   - Guarde en base de datos con Prisma
   - Devuelva respuesta JSON con éxito o errores

4. Registrar las rutas en index.ts

Implementa todo el código necesario.
```

### Prompt 3: Frontend React (formulario)
```
Necesito implementar el TICKET 3: Frontend para añadir candidatos.

Contexto:
- Frontend es React 18 + TypeScript (Create React App)
- Backend ya tiene endpoint POST /api/candidates en localhost:3010
- Necesito un formulario para añadir candidatos

Tareas:
1. Crear tipos TypeScript en src/types/candidate.ts para:
   - Education, WorkExperience, CandidateFormData

2. Crear servicio API en src/services/candidateService.ts que:
   - Haga POST a http://localhost:3010/api/candidates
   - Envíe FormData (para soportar archivos)

3. Crear componente src/components/AddCandidateForm.tsx con:
   - Campos: firstName, lastName, email (requeridos)
   - Campos: phone, address (opcionales)
   - Sección de educación (institución, título, fechas)
   - Sección de experiencia laboral (empresa, cargo, fechas)
   - Upload de CV (PDF/DOCX)
   - Validación de campos en tiempo real
   - Botón submit con estado de loading
   - Mensajes de éxito/error

4. Modificar src/App.tsx para mostrar:
   - Un botón "Añadir Candidato" 
   - El formulario cuando se hace clic

5. Añadir estilos CSS básicos y limpios

Implementa todo el código necesario.
```

## 3) Archivos creados o modificados
- `backend/prisma/schema.prisma` — agregado modelo `Candidate`.
- `backend/package.json` — dependencias para API (multer, express-validator) y CORS.
- `backend/src/prisma.ts` — cliente Prisma centralizado.
- `backend/src/services/candidateService.ts` — creación de candidatos.
- `backend/src/validators/candidateValidator.ts` — validación de payload.
- `backend/src/middleware/uploadMiddleware.ts` — subida de CV con Multer.
- `backend/src/controllers/candidateController.ts` — handler POST.
- `backend/src/routes/candidateRoutes.ts` — rutas `/api/candidates`.
- `backend/src/index.ts` — registro de rutas, body parsers y CORS.
- `frontend/src/types/candidate.ts` — tipos de formulario/educación/experiencia.
- `frontend/src/services/candidateService.ts` — llamada POST con FormData.
- `frontend/src/components/AddCandidateForm.tsx` — formulario completo con validación, CV y mensajes.
- `frontend/src/App.tsx` — botón “Añadir Candidato” y render del formulario.
- `frontend/src/App.css` — estilos para layout, formulario y alerts.

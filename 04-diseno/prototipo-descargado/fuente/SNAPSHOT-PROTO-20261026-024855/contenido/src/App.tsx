import { useEffect, useMemo, useRef, useState } from "react"

type IconName = "arrow" | "back" | "check" | "chevron" | "clock" | "close" | "document" | "edit" | "expand" | "home" | "info" | "layers" | "menu" | "more" | "plus" | "search" | "spark" | "trash" | "user"

function Icon({ name, size = 18 }: { name: IconName size?: number }) {
  const paths: Record<IconName, React.ReactNode> = {
    arrow: (
      <>
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </>
    ),
    back: (
      <>
        <path d="m15 18-6-6 6-6" />
        <path d="M9 12h10" />
      </>
    ),
    check: <path d="m5 12 4 4L19 7" />,
    chevron: <path d="m9 18 6-6-6-6" />,
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    close: (
      <>
        <path d="m6 6 12 12" />
        <path d="M18 6 6 18" />
      </>
    ),
    document: (
      <>
        <path d="M7 3h7l4 4v14H7z" />
        <path d="M14 3v5h5M10 12h5M10 16h5" />
      </>
    ),
    edit: (
      <>
        <path d="m4 20 4.5-1 10-10a2.1 2.1 0 0 0-3-3l-10 10z" />
        <path d="m14 7 3 3" />
      </>
    ),
    expand: (
      <>
        <path d="M8 3H3v5M16 3h5v5M8 21H3v-5M16 21h5v-5" />
        <path d="m3 8 5-5M21 8l-5-5M3 16l5 5M21 16l-5 5" />
      </>
    ),
    home: (
      <>
        <path d="m3 11 9-8 9 8" />
        <path d="M5 10v10h14V10M9 20v-6h6v6" />
      </>
    ),
    info: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 11v6M12 7h.01" />
      </>
    ),
    layers: (
      <>
        <path d="m12 3-9 5 9 5 9-5z" />
        <path d="m3 12 9 5 9-5M3 16l9 5 9-5" />
      </>
    ),
    menu: (
      <>
        <path d="M4 7h16M4 12h16M4 17h16" />
      </>
    ),
    more: (
      <>
        <circle cx="5" cy="12" r="1" />
        <circle cx="12" cy="12" r="1" />
        <circle cx="19" cy="12" r="1" />
      </>
    ),
    plus: (
      <>
        <path d="M12 5v14M5 12h14" />
      </>
    ),
    search: (
      <>
        <circle cx="10.5" cy="10.5" r="6.5" />
        <path d="m16 16 5 5" />
      </>
    ),
    spark: (
      <>
        <path d="m12 3 1.4 4.1L17.5 8.5l-4.1 1.4L12 14l-1.4-4.1-4.1-1.4 4.1-1.4z" />
        <path d="m19 15 .7 2.3L22 18l-2.3.7L19 21l-.7-2.3L16 18l2.3-.7z" />
      </>
    ),
    trash: (
      <>
        <path d="M4 7h16M9 7V4h6v3M7 7l1 14h8l1-14M10 11v6M14 11v6" />
      </>
    ),
    user: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21c.7-5 3.3-7 8-7s7.3 2 8 7" />
      </>
    ),
  }
  return (
    <svg
      aria-hidden="true"
      className="icon"
      width={size}
      height={size}
      viewBox="0 0 24 24"
    >
      {paths[name]}
    </svg>
  )
}

function Button({
  children,
  variant = "primary",
  icon,
  onClick,
  disabled,
  type = "button",
  className = "",
}: {
  children: React.ReactNode
  variant?: "primary" | "secondary" | "ghost" | "soft"
  icon?: IconName
  onClick?: () => void
  disabled?: boolean
  type?: "button" | "submit"
  className?: string
}) {
  return (
    <button
      className={`button button--${variant} ${className}`}
      onClick={onClick}
      disabled={disabled}
      type={type}
    >
      {icon && <Icon name={icon} size={16} />}
      {children}
    </button>
  )
}

function Field({
  label,
  value,
  onChange,
  multiline,
  hint,
  placeholder,
}: {
  label: string
  value: string
  onChange: (value: string) => void
  multiline?: boolean
  hint?: string
  placeholder?: string
}) {
  return (
    <label className="field">
      <span className="field__label">{label}</span>
      {multiline ? (
        <textarea
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          rows={5}
        />
      ) : (
        <input
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
        />
      )}
      {hint && <span className="field__hint">{hint}</span>}
    </label>
  )
}

function MarkdownEditor({
  value,
  onChange,
}: {
  value: string
  onChange: (value: string) => void
}) {
  const editorRef = useRef<HTMLTextAreaElement>(null)
  const [fullscreen, setFullscreen] = useState(false)
  const wrapSelection = (before: string, after = before) => {
    const editor = editorRef.current
    if (!editor) return
    const start = editor.selectionStart
    const end = editor.selectionEnd
    const selected = value.slice(start, end) || "texto"
    onChange(
      `${value.slice(0, start)}${before}${selected}${after}${value.slice(end)}`,
    )
    requestAnimationFrame(() => {
      editor.focus()
      editor.setSelectionRange(
        start + before.length,
        start + before.length + selected.length,
      )
    })
  }
  const addHeading = (level: number) => {
    const editor = editorRef.current
    if (!editor) return
    const lineStart = value.lastIndexOf("\n", editor.selectionStart - 1) + 1
    onChange(
      `${value.slice(0, lineStart)}${"#".repeat(level)} ${value.slice(lineStart)}`,
    )
    requestAnimationFrame(() => editor.focus())
  }
  return (
    <div
      className={`markdown-editor ${
        fullscreen ? "markdown-editor--fullscreen" : ""
      }`}
    >
      <div className="markdown-toolbar">
        <div className="format-group">
          <button onClick={() => wrapSelection("**")} aria-label="Negrilla">
            <strong>B</strong>
          </button>
          <button onClick={() => wrapSelection("_")} aria-label="Cursiva">
            <i>I</i>
          </button>
          <button
            onClick={() => wrapSelection("<u>", "</u>")}
            aria-label="Subrayado"
          >
            <u>U</u>
          </button>
          <span />
          <button onClick={() => addHeading(1)} aria-label="Título principal">
            H1
          </button>
          <button onClick={() => addHeading(2)} aria-label="Subtítulo">
            H2
          </button>
          <button onClick={() => wrapSelection("- ", "")} aria-label="Lista">
            Lista
          </button>
        </div>
        <button
          className="expand-editor"
          onClick={() => setFullscreen(!fullscreen)}
        >
          <Icon name={fullscreen ? "close" : "expand"} size={16} />
          {fullscreen ? "Salir" : "Ampliar"}
        </button>
      </div>
      <textarea
        ref={editorRef}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        rows={fullscreen ? 20 : 9}
        aria-label="Contenido de la sección"
      />
      <footer>
        <span>Markdown compatible</span>
        <span>{value.length} caracteres</span>
      </footer>
    </div>
  )
}

function Status({
  type,
  children,
}: {
  type: "confirmed" | "pending" | "error"
  children: React.ReactNode
}) {
  return (
    <span className={`status status--${type}`}>
      <Icon name={type === "confirmed" ? "check" : "info"} size={13} />
      {children}
    </span>
  )
}

type DocumentStatus = "approved" | "review"

function DocumentStatusSelect({
  value,
  onChange,
  disabled = false,
}: {
  value: DocumentStatus
  onChange: (value: DocumentStatus) => void
  disabled?: boolean
}) {
  const labels: Record<DocumentStatus, string> = {
    approved: "Aprobado",
    review: "En revisión",
  }
  return (
    <label
      className={`document-status document-status--${value} ${
        disabled ? "document-status--disabled" : ""
      }`}
    >
      <Icon name={value === "approved" ? "check" : "clock"} size={15} />
      <select
        value={value}
        onChange={(event) => onChange(event.target.value as DocumentStatus)}
        aria-label="Estado del documento"
        disabled={disabled}
      >
        {(Object.keys(labels) as DocumentStatus[]).map((status) => (
          <option value={status} key={status}>
            {labels[status]}
          </option>
        ))}
      </select>
      <Icon name="chevron" size={14} />
    </label>
  )
}

const stages = [
  {
    label: "Comprender el negocio",
    short: "Negocio",
    sections: ["La idea", "Público y problema", "Cómo funcionará", "Meta"],
  },
  {
    label: "Lo que hará la aplicación",
    short: "Aplicación",
    sections: ["Clientes", "Administración", "Barberos", "Alcance del MVP"],
  },
  {
    label: "Validar el comportamiento",
    short: "Comportamiento",
    sections: ["Escenarios", "Reglas", "Especificaciones", "Revisión final"],
  },
]

const stageContent = [
  [
    {
      title: "La idea",
      status: "confirmed" as const,
      body: "Una aplicación para organizar las citas de la barbería, evitar cruces de horarios y mantener la agenda en un solo lugar.",
      meta: "Confirmado por ti",
    },
    {
      title: "Público y problema",
      status: "confirmed" as const,
      body: "Los clientes necesitan reservar un horario disponible con facilidad. El equipo de la barbería necesita organizar la agenda y entender el rendimiento de barberos y franjas horarias.",
      meta: "Basado en tu idea y en una aclaración",
    },
    {
      title: "Cómo funcionará",
      status: "pending" as const,
      body: "Los clientes podrán consultar horarios y solicitar una cita. El equipo podrá organizar la agenda sin cruces y consultar el desempeño por barbero y horario. Falta confirmar cómo se gestionan las cancelaciones.",
      meta: "Propuesto por KOSMO · 1 punto pendiente",
    },
    {
      title: "Meta del proyecto",
      status: "confirmed" as const,
      body: "Mantener una agenda organizada, evitar citas cruzadas y tener una visión clara de la actividad de la barbería.",
      meta: "Confirmado por ti",
    },
  ],
  [
    {
      title: "Clientes",
      status: "confirmed" as const,
      body: "Quieren encontrar un horario disponible y reservar una cita con facilidad.",
      meta: "Actor confirmado · 2 funcionalidades · 3 requisitos",
    },
    {
      title: "Administración",
      status: "confirmed" as const,
      body: "Necesita organizar la agenda, evitar cruces y consultar el rendimiento del negocio.",
      meta: "Actor confirmado · 2 funcionalidades · 4 requisitos",
    },
    {
      title: "Barberos",
      status: "pending" as const,
      body: "Necesitan consultar sus próximas citas y entender cómo se distribuye su actividad.",
      meta: "Actor propuesto · 1 funcionalidad · 2 requisitos",
    },
    {
      title: "Alcance del MVP",
      status: "confirmed" as const,
      body: "El MVP incluye reserva de citas, agenda sin cruces y consulta básica de rendimiento. Las notificaciones automáticas y los pagos quedan para después.",
      meta: "3 funcionalidades en el MVP · 2 para después",
    },
  ],
  [
    {
      title: "Escenarios principales",
      status: "confirmed" as const,
      body: "Un cliente consulta la disponibilidad, elige barbero y horario, completa sus datos y recibe la confirmación de que la cita quedó registrada.",
      meta: "Vinculado a REQ-01 y REQ-02",
    },
    {
      title: "Reglas y excepciones",
      status: "pending" as const,
      body: "No se han definido reglas sobre cancelaciones o tiempo mínimo entre citas. Puedes continuar: este pendiente no es crítico para revisar la estructura.",
      meta: "Pendiente no crítico",
    },
    {
      title: "Especificaciones",
      status: "confirmed" as const,
      body: "ESP-01 · Dado un horario disponible, cuando un cliente confirma una cita, entonces ese horario deja de estar disponible para evitar cruces.",
      meta: "Derivada de REQ-01 · Ver origen",
    },
    {
      title: "Preparación para implementar",
      status: "pending" as const,
      body: "La estructura principal está preparada. Antes de implementar, revisa el pendiente sobre cancelaciones y confirma que las especificaciones reflejan el comportamiento esperado.",
      meta: "1 pendiente para revisar",
    },
  ],
]

const initialBusinessDocument = `## La idea
Una aplicación para organizar las citas de la barbería, evitar cruces de horarios y mantener la agenda en un solo lugar.

## Público y problema
Los clientes necesitan reservar un horario disponible con facilidad. El equipo de la barbería necesita organizar la agenda y entender el rendimiento de barberos y franjas horarias.

## Cómo funcionará
Los clientes podrán consultar horarios y solicitar una cita. El equipo podrá organizar la agenda sin cruces y consultar el desempeño por barbero y horario. Falta confirmar cómo se gestionan las cancelaciones.

## Meta del proyecto
Mantener una agenda organizada, evitar citas cruzadas y tener una visión clara de la actividad de la barbería.`

function Logo() {
  return (
    <div className="logo" aria-label="KOSMO">
      <span className="logo__mark">
        <span />
      </span>
      <strong>KOSMO</strong>
    </div>
  )
}

function projectInitials(name: string) {
  const words = name.trim().split(/\s+/).filter(Boolean)
  return words.length === 1
    ? words[0].slice(0, 2).toUpperCase()
    : words
        .map((word) => word[0])
        .join("")
        .toUpperCase()
}

function Modal({
  title,
  eyebrow,
  children,
  onClose,
  footer,
  wide,
}: {
  title: string
  eyebrow?: string
  children: React.ReactNode
  onClose: () => void
  footer: React.ReactNode
  wide?: boolean
}) {
  return (
    <div className="scrim" role="presentation">
      <section
        className={`modal ${wide ? "modal--wide" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <div className="modal__head">
          <div>
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            <h2 id="modal-title">{title}</h2>
          </div>
          <button className="icon-button" onClick={onClose} aria-label="Cerrar">
            <Icon name="close" />
          </button>
        </div>
        <div className="modal__body">{children}</div>
        <div className="modal__footer">{footer}</div>
      </section>
    </div>
  )
}

function Home({
  onOpen,
  onNew,
  onAccount,
}: {
  onOpen: () => void
  onNew: () => void
  onAccount: () => void
}) {
  const [projects, setProjects] = useState([
    {
      id: 1,
      name: "Ferretería",
      description:
        "Gestión de citas para evitar cruces, organizar la agenda y consultar el rendimiento de barberos y horarios.",
      status: "En progreso",
      stage: 2,
      updated: "Actualizado hoy",
      open: true,
    },
  ])
  const [query, setQuery] = useState("")
  const [filter, setFilter] = useState("Todos los estados")
  const [openProjectMenu, setOpenProjectMenu] = useState<number | null>(null)
  const [editingProject, setEditingProject] = useState<number | null>(null)
  const [deletingProject, setDeletingProject] = useState<number | null>(null)
  const [projectNotice, setProjectNotice] = useState("")
  const [projectName, setProjectName] = useState("")
  const visibleProjects = projects.filter(
    (project) =>
      project.name.toLowerCase().includes(query.toLowerCase()) &&
      (filter === "Todos los estados" || project.status === filter),
  )
  const activeProject = projects.find((project) => project.id === 1)
  const startProjectEdit = (id: number, name: string) => {
    setEditingProject(id)
    setProjectName(name)
  }
  return (
    <div className="home-page">
      <header className="home-header">
        <Logo />
        <button
          className="avatar"
          onClick={onAccount}
          aria-label="Abrir menú de cuenta"
        >
          AM
        </button>
      </header>
      <main className="home-main">
        <div className="welcome-row">
          <div>
            <p className="eyebrow">Tu espacio de trabajo</p>
            <h1>Da forma a tus ideas</h1>
            <p className="lead">
              KOSMO te ayuda a convertir una idea en especificaciones claras,
              paso a paso.
            </p>
          </div>
          <Button icon="plus" onClick={onNew}>
            Nuevo proyecto
          </Button>
        </div>
        {activeProject && (
          <section className="continue-card">
            <div className="continue-card__icon">
              <Icon name="arrow" />
            </div>
            <div className="continue-card__content">
              <p>Continuar donde lo dejaste</p>
              <h2>{activeProject.name}</h2>
              <span>
                Estás definiendo lo que hará la aplicación · Etapa 2 de 3
              </span>
            </div>
            <Button variant="secondary" onClick={onOpen}>
              Abrir <Icon name="arrow" size={16} />
            </Button>
          </section>
        )}
        <div className="home-tools">
          <h2>Todos los proyectos</h2>
          <div className="project-tools">
            <div className="search">
              <Icon name="search" size={17} />
              <input
                aria-label="Buscar proyectos"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Buscar proyectos"
              />
            </div>
            <label className="project-filter">
              <Icon name="layers" size={16} />
              <select
                value={filter}
                onChange={(event) => setFilter(event.target.value)}
                aria-label="Filtrar proyectos por estado"
              >
                <option>Todos los estados</option>
                <option>En progreso</option>
                <option>Borrador</option>
              </select>
              <Icon name="chevron" size={13} />
            </label>
          </div>
        </div>
        <section className="project-grid" aria-label="Tus proyectos">
          <button className="new-card" onClick={onNew}>
            <span>
              <Icon name="plus" />
            </span>
            <strong>Crear un nuevo proyecto</strong>
            <small>Empieza describiendo tu idea con tus palabras</small>
          </button>
          {visibleProjects.map((project) => (
            <article
              className={`project-card ${
                project.open ? "" : "project-card--static"
              }`}
              onClick={() => project.open && onOpen()}
              key={project.id}
            >
              <div className="project-card__header">
                <h2>{project.name}</h2>
                <div className="project-menu">
                  <button
                    className="project-menu__trigger"
                    onClick={(event) => {
                      event.stopPropagation()
                      setOpenProjectMenu(
                        openProjectMenu === project.id ? null : project.id,
                      )
                    }}
                    aria-label={`Opciones de ${project.name}`}
                    aria-expanded={openProjectMenu === project.id}
                  >
                    <Icon name="more" />
                  </button>
                  {openProjectMenu === project.id && (
                    <div
                      className="project-menu__popover"
                      onClick={(event) => event.stopPropagation()}
                    >
                      <button
                        onClick={() => {
                          setOpenProjectMenu(null)
                          startProjectEdit(project.id, project.name)
                        }}
                      >
                        <Icon name="edit" size={15} /> Cambiar nombre
                      </button>
                      <button
                        className="delete"
                        onClick={() => {
                          setOpenProjectMenu(null)
                          setDeletingProject(project.id)
                        }}
                      >
                        <Icon name="trash" size={15} /> Eliminar proyecto
                      </button>
                    </div>
                  )}
                </div>
              </div>
              <div className="project-card__copy">
                <Status type="pending">{project.status}</Status>
                <p>{project.description}</p>
              </div>
              <div className="project-card__progress">
                <div>
                  <span>Progreso</span>
                  <strong>
                    {project.stage === 0
                      ? "Sin iniciar"
                      : `${project.stage} de 3 etapas`}
                  </strong>
                </div>
                <div
                  className="segmented-progress"
                  aria-label={`Etapa ${project.stage} de 3`}
                >
                  {[1, 2, 3].map((step) => (
                    <span
                      className={
                        step < project.stage
                          ? "complete"
                          : step === project.stage
                            ? "current"
                            : ""
                      }
                      key={step}
                    />
                  ))}
                </div>
              </div>
              <footer>
                <span>{project.updated}</span>
                {project.open ? (
                  <span className="open-link">
                    Continuar <Icon name="arrow" size={15} />
                  </span>
                ) : (
                  <span>Solo información inicial</span>
                )}
              </footer>
            </article>
          ))}
        </section>
        <section className="how-it-works">
          <div className="how-it-works__head">
            <p className="eyebrow">Un camino claro</p>
            <h2>Cómo funciona KOSMO</h2>
          </div>
          <div className="stage-explainers">
            <article>
              <span>1</span>
              <div>
                <h3>Comprende el negocio</h3>
                <p>
                  Asegúrate de que KOSMO entienda tu negocio, para quién es, qué
                  problema resuelve y qué quiere lograr.
                </p>
              </div>
            </article>
            <article>
              <span>2</span>
              <div>
                <h3>Lo que hará la aplicación</h3>
                <p>
                  Define quién usará la aplicación, qué podrá hacer, qué queda
                  fuera y los requisitos que lo hacen verificable.
                </p>
              </div>
            </article>
            <article>
              <span>3</span>
              <div>
                <h3>Validar el comportamiento</h3>
                <p>
                  Comprueba cómo se comportará la aplicación en situaciones
                  concretas y deja las especificaciones listas.
                </p>
              </div>
            </article>
          </div>
          <div className="trust-message">
            <Icon name="info" />
            <p>
              En cada paso verás qué confirmaste tú, qué propone KOSMO y qué
              falta. Nada se aplica sin tu aprobación.
            </p>
          </div>
        </section>
      </main>
      {projectNotice && (
        <div className="project-toast">
          <Icon name="check" />
          <span>{projectNotice}</span>
          <button className="icon-button" onClick={() => setProjectNotice("")}>
            <Icon name="close" />
          </button>
        </div>
      )}
      {editingProject !== null && (
        <Modal
          eyebrow="Configuración del proyecto"
          title="Editar nombre"
          onClose={() => setEditingProject(null)}
          footer={
            <>
              <Button variant="ghost" onClick={() => setEditingProject(null)}>
                Cancelar
              </Button>
              <Button
                disabled={!projectName.trim()}
                onClick={() => {
                  setProjects((current) =>
                    current.map((project) =>
                      project.id === editingProject
                        ? { ...project, name: projectName.trim() }
                        : project,
                    ),
                  )
                  setEditingProject(null)
                  setProjectNotice("Nombre del proyecto actualizado")
                }}
              >
                Guardar cambios
              </Button>
            </>
          }
        >
          <Field
            label="Nombre del proyecto"
            value={projectName}
            onChange={setProjectName}
            hint="Usa un nombre breve que te permita identificar el proyecto."
          />
        </Modal>
      )}
      {deletingProject !== null && (
        <Modal
          eyebrow="Eliminar proyecto"
          title="¿Quieres eliminar este proyecto?"
          onClose={() => setDeletingProject(null)}
          footer={
            <>
              <Button variant="ghost" onClick={() => setDeletingProject(null)}>
                Cancelar
              </Button>
              <Button
                onClick={() => {
                  setProjects((current) =>
                    current.filter((project) => project.id !== deletingProject),
                  )
                  setDeletingProject(null)
                  setProjectNotice("Proyecto eliminado")
                }}
              >
                Eliminar proyecto
              </Button>
            </>
          }
        >
          <div className="delete-warning">
            <Icon name="trash" />
            <div>
              <strong>Esta acción no se puede deshacer</strong>
              <p>
                Se eliminará “
                {
                  projects.find((project) => project.id === deletingProject)
                    ?.name
                }
                ” y toda su información simulada.
              </p>
            </div>
          </div>
        </Modal>
      )}
    </div>
  )
}

function Sidebar({
  onHome,
  collapsed,
  setCollapsed,
}: {
  onHome: () => void
  collapsed: boolean
  setCollapsed: () => void
}) {
  return (
    <aside className={`sidebar ${collapsed ? "sidebar--collapsed" : ""}`}>
      <div className="sidebar__brand">
        <Logo />
        <button
          className="icon-button"
          onClick={setCollapsed}
          aria-label="Contraer navegación"
        >
          <Icon name="menu" />
        </button>
      </div>
      <nav>
        <button onClick={onHome}>
          <Icon name="home" />
          <span>Proyectos</span>
        </button>
        <p className="nav-label">Proyecto actual</p>
        <button className="nav-project active">
          <span className="mini-project">{projectInitials("Barbería")}</span>
          <span>
            Barbería<small>Etapa 1 de 3</small>
          </span>
        </button>
      </nav>
      <div className="sidebar__help">
        <Icon name="info" />
        <span>
          <strong>¿Necesitas ayuda?</strong>
          <small>Consulta cómo funciona KOSMO</small>
        </span>
      </div>
    </aside>
  )
}

function AiDrawer({
  stage,
  onClose,
  onApplyTask,
}: {
  stage: number
  onClose: () => void
  onApplyTask: () => void
}) {
  const [mode, setMode] = useState<"ask" | "task">("ask")
  const [prompt, setPrompt] = useState("")
  const [sentPrompt, setSentPrompt] = useState("")
  const [applied, setApplied] = useState(false)
  const stageName = stages[stage].label
  const submit = () => {
    if (!prompt.trim()) return
    setSentPrompt(prompt)
    setPrompt("")
    setApplied(false)
  }
  return (
    <section className="assistant-chat" aria-label="Asistente KOSMO">
      <header>
        <div className="ai-title">
          <span>
            <Icon name="spark" />
          </span>
          <div>
            <strong>Asistente KOSMO</strong>
            <small>Trabajando en {stageName}</small>
          </div>
        </div>
        <button
          className="icon-button"
          onClick={onClose}
          aria-label="Cerrar asistente"
        >
          <Icon name="close" />
        </button>
      </header>
      <div className="assistant-context">
        <Icon name="document" size={14} />
        <span>Contexto actual</span>
        <strong>{stageName}</strong>
      </div>
      <div className="assistant-modes">
        <button
          className={mode === "ask" ? "active" : ""}
          onClick={() => {
            setMode("ask")
            setSentPrompt("")
          }}
        >
          <Icon name="info" size={15} />
          <span>
            <strong>Preguntar</strong>
            <small>Comprende y resuelve dudas</small>
          </span>
        </button>
        <button
          className={mode === "task" ? "active" : ""}
          onClick={() => {
            setMode("task")
            setSentPrompt("")
          }}
        >
          <Icon name="spark" size={15} />
          <span>
            <strong>Ejecutar tarea</strong>
            <small>Propone cambios para aprobar</small>
          </span>
        </button>
      </div>
      <div className="chat-body">
        <div className="chat-message assistant">
          <span>
            <Icon name="spark" size={14} />
          </span>
          <div>
            {mode === "ask" ? (
              <p>
                Puedo responder usando la información confirmada de esta etapa.
                ¿Qué necesitas comprender?
              </p>
            ) : (
              <p>
                Describe el cambio que necesitas. Prepararé una propuesta y no
                modificaré nada sin tu aprobación.
              </p>
            )}
          </div>
        </div>
        {!sentPrompt && (
          <div className="chat-suggestions">
            {(mode === "ask"
              ? ["¿Qué información falta?", "Explícame el alcance del MVP"]
              : ["Aclara este documento", "Detecta requisitos ambiguos"]
            ).map((suggestion) => (
              <button key={suggestion} onClick={() => setPrompt(suggestion)}>
                {suggestion}
              </button>
            ))}
          </div>
        )}
        {sentPrompt && (
          <>
            <div className="chat-message user">
              <div>
                <p>{sentPrompt}</p>
              </div>
            </div>
            {mode === "ask" ? (
              <div className="chat-message assistant">
                <span>
                  <Icon name="spark" size={14} />
                </span>
                <div>
                  <p>
                    {stage === 0
                      ? "El documento describe con claridad la idea, el público, el problema y la meta. Aún conviene definir cómo se gestionan las cancelaciones antes de implementar."
                      : "El MVP prioriza reservar citas y mantener una agenda sin cruces. La consulta avanzada de rendimiento y la agenda personal de cada barbero están planificadas para después."}
                  </p>
                  <small>Basado en {stageName}</small>
                </div>
              </div>
            ) : (
              <div className="task-proposal">
                <div>
                  <Status type={applied ? "confirmed" : "pending"}>
                    {applied ? "Cambio aplicado" : "Propuesta para revisar"}
                  </Status>
                  <small>
                    {applied
                      ? "Guardado en el documento"
                      : "Nada se aplicará automáticamente"}
                  </small>
                </div>
                <h3>
                  {stage === 0
                    ? "Añadir una aclaración sobre cancelaciones"
                    : "Hacer verificable la reserva sin cruces"}
                </h3>
                <div className="task-change">
                  <small>Propuesta</small>
                  <p>
                    {stage === 0
                      ? "Las cancelaciones liberan el horario para que pueda reservarlo otro cliente. La anticipación mínima queda pendiente de confirmar."
                      : "Antes de guardar una reserva, el sistema verifica nuevamente que el horario del barbero siga disponible."}
                  </p>
                </div>
                <div className="task-impact">
                  <Icon name="layers" size={14} />
                  <span>
                    Impacto:{" "}
                    {stage === 0
                      ? "Cómo funcionará"
                      : "Clientes → Reservar una cita → REQ-03"}
                  </span>
                </div>
                {!applied && (
                  <div className="proposal-actions">
                    <Button variant="ghost" onClick={() => setSentPrompt("")}>
                      Descartar
                    </Button>
                    <Button
                      onClick={() => {
                        onApplyTask()
                        setApplied(true)
                      }}
                    >
                      Aplicar cambio
                    </Button>
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </div>
      <div className="chat-composer">
        <textarea
          value={prompt}
          onChange={(event) => setPrompt(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.shiftKey) {
              event.preventDefault()
              submit()
            }
          }}
          placeholder={
            mode === "ask"
              ? "Pregunta sobre esta etapa…"
              : "Describe una tarea o cambio…"
          }
          rows={2}
        />
        <button onClick={submit} disabled={!prompt.trim()} aria-label="Enviar">
          <Icon name="arrow" />
        </button>
      </div>
      <footer>
        <Icon name="info" size={12} /> KOSMO puede equivocarse. Revisa las
        propuestas antes de aplicarlas.
      </footer>
    </section>
  )
}

function InlineMarkdown({ text }: { text: string }) {
  return (
    <>
      {text
        .split(/(\*\*.*?\*\*|_.*?_|<u>.*?<\/u>)/g)
        .filter(Boolean)
        .map((part, index) => {
          if (part.startsWith("**") && part.endsWith("**"))
            return <strong key={index}>{part.slice(2, -2)}</strong>
          if (part.startsWith("_") && part.endsWith("_"))
            return <em key={index}>{part.slice(1, -1)}</em>
          if (part.startsWith("<u>") && part.endsWith("</u>"))
            return <u key={index}>{part.slice(3, -4)}</u>
          return <span key={index}>{part}</span>
        })}
    </>
  )
}

function RenderedMarkdown({
  value,
  anchors = false,
}: {
  value: string
  anchors?: boolean
}) {
  let headingIndex = -1
  return (
    <div className="rendered-markdown">
      {value.split("\n").map((line, index) => {
        if (line.startsWith("## ")) {
          headingIndex += 1
          return (
            <h2
              id={anchors ? `section-0-${headingIndex}` : undefined}
              key={`${line}-${index}`}
            >
              <InlineMarkdown text={line.replace("## ", "")} />
            </h2>
          )
        }
        if (line.startsWith("# "))
          return (
            <h2 key={`${line}-${index}`}>
              <InlineMarkdown text={line.replace("# ", "")} />
            </h2>
          )
        if (line.startsWith("- "))
          return (
            <p className="markdown-list" key={`${line}-${index}`}>
              <InlineMarkdown text={line.replace("- ", "")} />
            </p>
          )
        return line ? (
          <p key={`${line}-${index}`}>
            <InlineMarkdown text={line} />
          </p>
        ) : (
          <span className="document-space" key={`space-${index}`} />
        )
      })}
    </div>
  )
}

function StageOneDocument({
  value,
  onChange,
  onSave,
  savedValue,
  editing,
  setEditing,
  status,
  onStatusChange,
}: {
  value: string
  onChange: (value: string) => void
  onSave: () => void
  savedValue: string
  editing: boolean
  setEditing: (value: boolean) => void
  status: DocumentStatus
  onStatusChange: (value: DocumentStatus) => void
}) {
  const dirty = value !== savedValue
  return (
    <article
      className={`business-document ${
        editing ? "business-document--editing" : ""
      }`}
    >
      <header>
        <div>
          <p>Documento del negocio</p>
          <div>
            <h2>Lo que KOSMO entendió</h2>
            {editing && dirty && (
              <span className="dirty-label">
                <i />
                Guardando cambios…
              </span>
            )}
          </div>
        </div>
        <div className="document-header-actions">
          <DocumentStatusSelect
            value={status}
            onChange={onStatusChange}
            disabled={editing}
          />
          <Button
            variant={editing ? "primary" : "secondary"}
            icon={editing ? "check" : "edit"}
            onClick={() => {
              if (editing) {
                if (dirty) onSave()
                setEditing(false)
              } else setEditing(true)
            }}
          >
            {editing ? "Guardar cambios" : "Editar documento"}
          </Button>
        </div>
      </header>
      {editing ? (
        <div className="business-editor">
          <div className="editor-guidance">
            <div>
              <Icon name="info" />
              <p>
                Edita todos los temas en un mismo lugar. Para recibir ayuda,
                abre el asistente KOSMO desde el encabezado.
              </p>
            </div>
          </div>
          <MarkdownEditor value={value} onChange={onChange} />
        </div>
      ) : (
        <div
          className="business-document__content"
          role="button"
          tabIndex={0}
          onClick={() => setEditing(true)}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") setEditing(true)
          }}
          aria-label="Editar documento"
        >
          <RenderedMarkdown value={savedValue} anchors />
          <span className="click-to-edit">
            <Icon name="edit" size={14} /> Haz clic en el documento para
            editarlo
          </span>
        </div>
      )}
      <footer>
        <span>
          <Icon name="clock" size={14} /> Guardado automático activado
        </span>
        <span>Confirma toda la etapa al continuar</span>
      </footer>
    </article>
  )
}

function RequirementsDocument({
  requirements,
  onSave,
}: {
  requirements: string[]
  onSave: (requirements: string[]) => void
}) {
  const source = requirements
    .map((requirement) => `- ${requirement}`)
    .join("\n")
  const [value, setValue] = useState(source)
  const [editing, setEditing] = useState(false)
  useEffect(() => setValue(source), [source])
  const save = () => {
    const next = value
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => line.replace(/^-\s*/, ""))
    onSave(next)
    setEditing(false)
  }
  return (
    <div className="requirements-document">
      <header>
        <div>
          <Icon name="document" size={15} />
          <span>
            <strong>Documento de requisitos</strong>
            <small>{requirements.length} requisitos verificables</small>
          </span>
        </div>
        <Button
          variant={editing ? "primary" : "ghost"}
          icon={editing ? "check" : "edit"}
          onClick={() => (editing ? save() : setEditing(true))}
        >
          {editing ? "Guardar cambios" : "Editar documento"}
        </Button>
      </header>
      {editing ? (
        <div className="requirements-document__editor">
          <MarkdownEditor value={value} onChange={setValue} />
          <p>
            <Icon name="info" size={13} /> Escribe un requisito por línea usando
            una lista Markdown.
          </p>
        </div>
      ) : (
        <div
          className="requirements-document__content"
          role="button"
          tabIndex={0}
          onClick={() => setEditing(true)}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") setEditing(true)
          }}
        >
          <RenderedMarkdown
            value={value || "- Aún no hay requisitos. Haz clic para comenzar."}
          />
          <span>
            <Icon name="edit" size={13} /> Haz clic para editar
          </span>
        </div>
      )}
    </div>
  )
}

type ActorGroup = {
  actor: string
  need: string
  status: "confirmed" | "suggested"
  capabilityText: string
  segmentationStarted: boolean
  segmentationConfirmed: boolean
  features: {
    name: string
    description: string
    mvp: boolean
    requirements: string[]
    requirementStates?: Array<"proposed" | "confirmed" | "pending">
  }[]
}

type EntityTarget = {
  kind: "actor" | "feature" | "requirement"
  actorIndex: number
  featureIndex?: number
  requirementIndex?: number
}

const initialActorGroups: ActorGroup[] = [
  {
    actor: "Clientes",
    need: "Encontrar un horario disponible y reservar sin tener que llamar a la barbería.",
    status: "suggested" as const,
    capabilityText:
      "Consultar horarios disponibles por barbero. Reservar una cita y recibir confirmación.",
    segmentationStarted: false,
    segmentationConfirmed: false,
    features: [
      {
        name: "Consultar disponibilidad",
        description: "Ver horarios libres por fecha y barbero antes de elegir.",
        mvp: true,
        requirements: [
          "REQ-01 · Mostrar únicamente horarios disponibles.",
          "REQ-02 · Permitir filtrar la disponibilidad por barbero.",
        ],
      },
      {
        name: "Reservar una cita",
        description:
          "Elegir un horario, completar los datos y recibir una confirmación.",
        mvp: true,
        requirements: ["REQ-03 · Impedir dos reservas en el mismo horario."],
      },
    ],
  },
  {
    actor: "Administración",
    need: "Mantener la agenda organizada y comprender el rendimiento de la barbería.",
    status: "suggested" as const,
    capabilityText:
      "Organizar la agenda de todo el equipo. Consultar el rendimiento por barbero y horario.",
    segmentationStarted: false,
    segmentationConfirmed: false,
    features: [
      {
        name: "Organizar la agenda",
        description:
          "Consultar y gestionar las citas de todo el equipo desde un solo lugar.",
        mvp: true,
        requirements: [
          "REQ-04 · Mostrar las citas por día y barbero.",
          "REQ-05 · Señalar conflictos antes de guardar un cambio.",
        ],
      },
      {
        name: "Consultar rendimiento",
        description: "Comparar la actividad por barbero y por franja horaria.",
        mvp: false,
        requirements: [
          "REQ-06 · Agrupar las citas atendidas por barbero.",
          "REQ-07 · Mostrar la distribución de citas por horario.",
        ],
      },
    ],
  },
  {
    actor: "Barberos",
    need: "Consultar sus próximas citas y entender cómo se distribuye su actividad.",
    status: "suggested" as const,
    capabilityText: "",
    segmentationStarted: false,
    segmentationConfirmed: false,
    features: [
      {
        name: "Consultar agenda personal",
        description:
          "Ver las próximas citas asignadas y los espacios disponibles.",
        mvp: false,
        requirements: [
          "REQ-08 · Mostrar únicamente las citas del barbero.",
          "REQ-09 · Ordenar las citas por fecha y hora.",
        ],
      },
    ],
  },
]

function buildCanonicalRequirements(
  actor: string,
  featureName: string,
  featureDescription: string,
) {
  return [
    `**Actor:** ${actor}\n\n**Intención:** Completar ${featureName.toLowerCase()} de forma clara.\n\n**Condición:** Cuando ${actor.toLowerCase()} ha proporcionado la información necesaria.\n\n**Comportamiento esperado:** La aplicación permite ${featureDescription.toLowerCase()}.\n\n**Resultado observable:** La acción queda registrada y se muestra una confirmación comprensible.\n\n**Criterio de aceptación:** Comprobemos: si la información es válida y ${actor.toLowerCase()} confirma la acción, la aplicación debe completarla y mostrar el resultado. ¿Correcto?`,
    `**Actor:** ${actor}\n\n**Intención:** Evitar errores al intentar ${featureName.toLowerCase()}.\n\n**Condición:** Cuando falta información o existe un conflicto con los datos actuales.\n\n**Comportamiento esperado:** La aplicación no guarda la acción y explica qué debe corregirse.\n\n**Resultado observable:** ${actor} conserva la información ingresada y ve un mensaje específico junto al dato que requiere atención.\n\n**Criterio de aceptación:** Comprobemos: si existe un conflicto, la aplicación debe impedir el guardado, conservar el trabajo y explicar cómo continuar. ¿Correcto?`,
    `**Actor:** ${actor}\n\n**Intención:** Conocer el estado de ${featureName.toLowerCase()}.\n\n**Condición:** Después de completar o intentar la acción.\n\n**Comportamiento esperado:** La aplicación comunica si la acción fue completada, quedó pendiente o requiere una corrección.\n\n**Resultado observable:** ${actor} ve un estado y una siguiente acción clara.\n\n**Criterio de aceptación:** Comprobemos: después de la acción, el usuario debe poder reconocer qué ocurrió y qué puede hacer a continuación. ¿Correcto?`,
  ]
}

function StageTwoDocument({
  groups,
  setGroups,
  onEdit,
  onEntityEdit,
  onOpenRequirements,
}: {
  groups: ActorGroup[]
  setGroups: React.Dispatch<React.SetStateAction<ActorGroup[]>>
  onEdit: (index: number) => void
  onEntityEdit: (target: EntityTarget) => void
  onOpenRequirements: (actorIndex: number, featureIndex: number) => void
}) {
  const [expandedActor, setExpandedActor] = useState<number | null>(0)
  const [featureToDelete, setFeatureToDelete] = useState<{
    actorIndex: number
    featureIndex: number
  } | null>(null)
  const mvpCount = groups
    .flatMap((group) => group.features)
    .filter((feature) => feature.mvp).length
  const laterCount = groups
    .flatMap((group) => group.features)
    .filter((feature) => !feature.mvp).length
  const toggleMvp = (actorIndex: number, featureIndex: number) => {
    setGroups((current) =>
      current.map((group, groupIndex) =>
        groupIndex !== actorIndex
          ? group
          : {
              ...group,
              features: group.features.map((feature, itemIndex) =>
                itemIndex === featureIndex
                  ? { ...feature, mvp: !feature.mvp }
                  : feature,
              ),
            },
      ),
    )
  }
  const updateActor = (actorIndex: number, update: Partial<ActorGroup>) =>
    setGroups((current) =>
      current.map((group, index) =>
        index === actorIndex ? { ...group, ...update } : group,
      ),
    )
  const segmentCapabilities = (actorIndex: number) => {
    setGroups((current) =>
      current.map((group, index) => {
        if (index !== actorIndex) return group
        const lines = group.capabilityText
          .split(/\n|\. /)
          .map((line) => line.replace(/^[-•]\s*/, "").trim())
          .filter(Boolean)
        const features = lines.map((line) => ({
          name: line.split(" ").slice(0, 5).join(" ").replace(/[.,]$/, ""),
          description: line,
          mvp: true,
          requirements: [] as string[],
          requirementStates: [] as Array<"proposed" | "confirmed" | "pending">,
        }))
        return {
          ...group,
          segmentationStarted: true,
          segmentationConfirmed: false,
          features,
        }
      }),
    )
  }
  const confirmSegmentation = (actorIndex: number) => {
    setGroups((current) =>
      current.map((group, index) =>
        index !== actorIndex
          ? group
          : {
              ...group,
              segmentationConfirmed: true,
              features: group.features.map((feature) =>
                feature.requirements.length >= 3
                  ? feature
                  : {
                      ...feature,
                      requirements: buildCanonicalRequirements(
                        group.actor,
                        feature.name,
                        feature.description,
                      ),
                      requirementStates: ["proposed", "proposed", "proposed"],
                    },
              ),
            },
      ),
    )
  }
  const featureHealth = (feature: ActorGroup["features"][number]) => {
    if (!feature.requirements.length)
      return { label: "Sin requisitos", type: "empty" }
    const states =
      feature.requirementStates?.length === feature.requirements.length
        ? feature.requirementStates
        : feature.requirements.map(() => "proposed" as const)
    const pending = states.filter((state) => state === "pending").length
    const proposed = states.filter((state) => state === "proposed").length
    const confirmed = states.filter((state) => state === "confirmed").length
    if (pending)
      return {
        label: `${feature.requirements.length} requisitos · ${pending} pendiente${
          pending > 1 ? "s" : ""
        }`,
        type: "pending",
      }
    if (confirmed === feature.requirements.length)
      return {
        label: `${confirmed} de ${feature.requirements.length} confirmados`,
        type: "healthy",
      }
    return {
      label: `${feature.requirements.length} requisitos · ${proposed} sin revisar`,
      type: "review",
    }
  }
  return (
    <div className="actor-document">
      <div className="actor-document__intro">
        <div>
          <p className="eyebrow">Personas que usarán la aplicación</p>
          <h2>Actores y sus funcionalidades</h2>
          <span>
            Abre cada actor para revisar qué necesita, qué podrá hacer y los
            requisitos asociados.
          </span>
        </div>
        <Button
          icon="plus"
          onClick={() => onEntityEdit({ kind: "actor", actorIndex: -1 })}
        >
          Crear actor
        </Button>
      </div>
      {groups.map((group, index) => (
        <article
          className={`actor-section ${
            expandedActor === index ? "expanded" : ""
          }`}
          id={index < 3 ? `section-1-${index}` : undefined}
          key={`${group.actor}-${index}`}
        >
          <header className="actor-section__head">
            <button
              className="actor-toggle"
              onClick={() =>
                setExpandedActor(expandedActor === index ? null : index)
              }
              aria-expanded={expandedActor === index}
            >
              <div className="actor-identity">
                <span>
                  <Icon name="user" />
                </span>
                <div>
                  <div className="actor-title">
                    <span className="hierarchy-number">{index + 1}</span>
                    <h2>{group.actor}</h2>
                    {group.status === "suggested" && (
                      <span className="kosmo-suggestion">
                        <Icon name="spark" size={12} /> Sugerido por KOSMO
                      </span>
                    )}
                  </div>
                  <p>
                    <strong>Necesidad:</strong> {group.need}
                  </p>
                  <small>
                    {group.features.length}{" "}
                    {group.features.length === 1
                      ? "funcionalidad"
                      : "funcionalidades"}{" "}
                    ·{" "}
                    {
                      group.features.flatMap((feature) => feature.requirements)
                        .length
                    }{" "}
                    requisitos
                  </small>
                </div>
              </div>
              <Icon name="chevron" size={17} />
            </button>
            <div className="actor-header-actions">
              {group.status === "suggested" ? (
                <>
                  <Button
                    variant="ghost"
                    onClick={() =>
                      setGroups((current) =>
                        current.filter((_, actorIndex) => actorIndex !== index),
                      )
                    }
                  >
                    Descartar
                  </Button>
                  <Button
                    variant="secondary"
                    icon="edit"
                    onClick={() =>
                      onEntityEdit({ kind: "actor", actorIndex: index })
                    }
                  >
                    Editar
                  </Button>
                  <Button
                    onClick={() => {
                      updateActor(index, { status: "confirmed" })
                      setExpandedActor(index)
                    }}
                  >
                    Confirmar
                  </Button>
                </>
              ) : (
                <button
                  className="edit-button"
                  onClick={() =>
                    onEntityEdit({ kind: "actor", actorIndex: index })
                  }
                >
                  <Icon name="edit" size={16} /> Editar actor
                </button>
              )}
            </div>
          </header>
          {expandedActor === index && group.status === "confirmed" && (
            <>
              {!group.segmentationStarted ? (
                <div className="actor-question">
                  <p className="eyebrow">Una sola pregunta</p>
                  <h3>
                    ¿Qué debería poder hacer {group.actor} en la aplicación?
                  </h3>
                  <p>
                    Cuéntamelo con tus palabras; puedes listar varias cosas.
                  </p>
                  <textarea
                    value={group.capabilityText}
                    onChange={(event) =>
                      updateActor(index, { capabilityText: event.target.value })
                    }
                    placeholder={
                      "Ej. Consultar horarios disponibles\\nReservar una cita\\nRecibir una confirmación"
                    }
                    rows={7}
                  />
                  <div className="actor-question__footer">
                    <span>
                      <Icon name="info" size={13} /> Describe acciones del
                      negocio, no pantallas ni detalles técnicos.
                    </span>
                    {!group.capabilityText.trim() && (
                      <small>
                        Puedes continuar sin responder; este actor tendrá 0% de
                        avance.
                      </small>
                    )}
                    <Button onClick={() => segmentCapabilities(index)}>
                      Ya terminé
                    </Button>
                  </div>
                </div>
              ) : !group.segmentationConfirmed ? (
                <div className="segmentation-review">
                  <header>
                    <div>
                      <p className="eyebrow">Revisa la segmentación</p>
                      <h3>
                        Detecté {group.features.length} funcionalidades para{" "}
                        {group.actor}. ¿Son correctas?
                      </h3>
                      <span>
                        Puedes renombrarlas, eliminar o añadir una nueva antes
                        de confirmar.
                      </span>
                    </div>
                    <Button
                      variant="secondary"
                      icon="plus"
                      onClick={() =>
                        onEntityEdit({
                          kind: "feature",
                          actorIndex: index,
                          featureIndex: -1,
                        })
                      }
                    >
                      Añadir nueva
                    </Button>
                  </header>
                  <div className="candidate-list">
                    {group.features.length ? (
                      group.features.map((feature, featureIndex) => (
                        <div key={`${feature.name}-${featureIndex}`}>
                          <input
                            value={feature.name}
                            onChange={(event) =>
                              setGroups((current) =>
                                current.map((item, actorIndex) =>
                                  actorIndex !== index
                                    ? item
                                    : {
                                        ...item,
                                        features: item.features.map(
                                          (currentFeature, currentIndex) =>
                                            currentIndex === featureIndex
                                              ? {
                                                  ...currentFeature,
                                                  name: event.target.value,
                                                }
                                              : currentFeature,
                                        ),
                                      },
                                ),
                              )
                            }
                            aria-label={`Nombre de funcionalidad ${featureIndex + 1}`}
                          />
                          <button
                            onClick={() =>
                              setGroups((current) =>
                                current.map((item, actorIndex) =>
                                  actorIndex !== index
                                    ? item
                                    : {
                                        ...item,
                                        features: item.features.filter(
                                          (_, currentIndex) =>
                                            currentIndex !== featureIndex,
                                        ),
                                      },
                                ),
                              )
                            }
                            aria-label="Eliminar funcionalidad"
                          >
                            <Icon name="trash" size={15} />
                          </button>
                        </div>
                      ))
                    ) : (
                      <div className="segmentation-empty">
                        <Icon name="info" />
                        <p>
                          <strong>No detectamos funcionalidades todavía</strong>
                          <span>
                            Puedes añadir una manualmente o dejar este actor
                            para después.
                          </span>
                        </p>
                        <Button
                          variant="secondary"
                          icon="plus"
                          onClick={() =>
                            onEntityEdit({
                              kind: "feature",
                              actorIndex: index,
                              featureIndex: -1,
                            })
                          }
                        >
                          Añadir funcionalidad
                        </Button>
                      </div>
                    )}
                  </div>
                  <footer>
                    <Button
                      variant="ghost"
                      onClick={() =>
                        updateActor(index, { segmentationStarted: false })
                      }
                    >
                      Volver a mi respuesta
                    </Button>
                    <Button onClick={() => confirmSegmentation(index)}>
                      Confirmar funcionalidades
                    </Button>
                  </footer>
                </div>
              ) : (
                <div className="feature-list">
                  <div className="nested-label">
                    <span>Funcionalidades confirmadas</span>
                    <button
                      onClick={() =>
                        onEntityEdit({
                          kind: "feature",
                          actorIndex: index,
                          featureIndex: -1,
                        })
                      }
                    >
                      <Icon name="plus" size={14} /> Añadir funcionalidad
                    </button>
                  </div>
                  {group.features.length ? (
                    group.features.map((feature, featureIndex) => {
                      const health = featureHealth(feature)
                      return (
                        <section
                          className="feature-card"
                          key={`${feature.name}-${featureIndex}`}
                        >
                          <div className="feature-card__head">
                            <div>
                              <div className="feature-card__title">
                                <span className="hierarchy-number hierarchy-number--feature">
                                  {index + 1}.{featureIndex + 1}
                                </span>
                                <h3>{feature.name}</h3>
                                <button
                                  className={`health-badge health-badge--${health.type}`}
                                  onClick={() =>
                                    onOpenRequirements(index, featureIndex)
                                  }
                                >
                                  {health.label}
                                </button>
                              </div>
                              <p>{feature.description}</p>
                            </div>
                          </div>
                          <div className="feature-card__toolbar">
                            <Button
                              variant="soft"
                              icon="document"
                              onClick={() =>
                                onOpenRequirements(index, featureIndex)
                              }
                            >
                              Ver requisitos
                            </Button>
                            <button
                              onClick={() =>
                                onEntityEdit({
                                  kind: "feature",
                                  actorIndex: index,
                                  featureIndex,
                                })
                              }
                            >
                              <Icon name="edit" size={14} /> Editar descripción
                            </button>
                            <button
                              onClick={() => toggleMvp(index, featureIndex)}
                            >
                              <Icon name="layers" size={14} />{" "}
                              {feature.mvp
                                ? "Mover fuera del MVP"
                                : "Incluir en MVP"}
                            </button>
                            <button
                              className="delete"
                              onClick={() =>
                                setFeatureToDelete({
                                  actorIndex: index,
                                  featureIndex,
                                })
                              }
                            >
                              <Icon name="trash" size={14} /> Eliminar
                            </button>
                          </div>
                        </section>
                      )
                    })
                  ) : (
                    <div className="feature-empty">
                      <Icon name="layers" />
                      <div>
                        <strong>
                          Este actor todavía no tiene funcionalidades
                        </strong>
                        <p>
                          Añade una cuando tengas más información. Su progreso
                          se mantendrá en 0%.
                        </p>
                      </div>
                      <Button
                        variant="secondary"
                        icon="plus"
                        onClick={() =>
                          onEntityEdit({
                            kind: "feature",
                            actorIndex: index,
                            featureIndex: -1,
                          })
                        }
                      >
                        Añadir funcionalidad
                      </Button>
                    </div>
                  )}
                </div>
              )}
            </>
          )}
        </article>
      ))}
      <article className="scope-summary" id="section-1-3">
        <div>
          <span>
            <Icon name="layers" />
          </span>
          <div>
            <h2>Alcance del MVP</h2>
            <p>
              Las funcionalidades marcadas como MVP son las que KOSMO preparará
              primero.
            </p>
          </div>
        </div>
        <div className="scope-counts">
          <strong>{mvpCount}</strong>
          <span>En el MVP</span>
          <i />
          <strong>{laterCount}</strong>
          <span>Para después</span>
        </div>
        <Button variant="ghost" icon="edit" onClick={() => onEdit(3)}>
          Revisar alcance
        </Button>
      </article>
      {featureToDelete && (
        <Modal
          eyebrow="Eliminar funcionalidad"
          title="¿Eliminar esta funcionalidad?"
          onClose={() => setFeatureToDelete(null)}
          footer={
            <>
              <Button variant="ghost" onClick={() => setFeatureToDelete(null)}>
                Cancelar
              </Button>
              <Button
                onClick={() => {
                  setGroups((current) =>
                    current.map((group, actorIndex) =>
                      actorIndex !== featureToDelete.actorIndex
                        ? group
                        : {
                            ...group,
                            features: group.features.filter(
                              (_, featureIndex) =>
                                featureIndex !== featureToDelete.featureIndex,
                            ),
                          },
                    ),
                  )
                  setFeatureToDelete(null)
                }}
              >
                Eliminar funcionalidad
              </Button>
            </>
          }
        >
          <div className="delete-warning">
            <Icon name="trash" />
            <div>
              <strong>También se quitarán sus requisitos</strong>
              <p>
                Esta acción modifica el alcance y el progreso del actor. Podrás
                recrearla manualmente más adelante.
              </p>
            </div>
          </div>
        </Modal>
      )}
    </div>
  )
}

function ScopeReviewModal({
  groups,
  onClose,
  onSave,
}: {
  groups: ActorGroup[]
  onClose: () => void
  onSave: (groups: ActorGroup[]) => void
}) {
  const [draftGroups, setDraftGroups] = useState(groups)
  const features = draftGroups.flatMap((group, actorIndex) =>
    group.features.map((feature, featureIndex) => ({
      feature,
      actor: group.actor,
      actorIndex,
      featureIndex,
    })),
  )
  const updateScope = (
    actorIndex: number,
    featureIndex: number,
    mvp: boolean,
  ) => {
    setDraftGroups((current) =>
      current.map((group, currentActor) =>
        currentActor !== actorIndex
          ? group
          : {
              ...group,
              features: group.features.map((feature, currentFeature) =>
                currentFeature === featureIndex ? { ...feature, mvp } : feature,
              ),
            },
      ),
    )
  }
  const included = features.filter((item) => item.feature.mvp)
  const later = features.filter((item) => !item.feature.mvp)
  const renderFeature = ({
    feature,
    actor,
    actorIndex,
    featureIndex,
  }: typeof features[number]) => (
    <div className="scope-feature-row" key={`${actor}-${feature.name}`}>
      <div className="scope-feature-row__copy">
        <span>
          <Icon name="user" size={12} /> {actorIndex + 1}.{featureIndex + 1} ·{" "}
          {actor}
        </span>
        <strong>{feature.name}</strong>
        <p>{feature.description}</p>
      </div>
      <label className={`scope-toggle ${feature.mvp ? "active" : ""}`}>
        <input
          type="checkbox"
          checked={feature.mvp}
          onChange={(event) =>
            updateScope(actorIndex, featureIndex, event.target.checked)
          }
        />
        <span>{feature.mvp ? "Incluida en MVP" : "Incluir en MVP"}</span>
      </label>
    </div>
  )
  return (
    <Modal
      wide
      eyebrow="Etapa 2 · Alcance"
      title="Revisar alcance del MVP"
      onClose={onClose}
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            Cancelar
          </Button>
          <Button onClick={() => onSave(draftGroups)}>Guardar alcance</Button>
        </>
      }
    >
      <div className="scope-editor-intro">
        <Icon name="document" />
        <div>
          <strong>Documento de alcance</strong>
          <p>
            Decide qué funcionalidades debe preparar KOSMO primero. Cada una
            conserva el vínculo con su actor.
          </p>
        </div>
        <span>{included.length} en el MVP</span>
      </div>
      <div className="scope-editor-section">
        <header>
          <div>
            <span>
              <Icon name="check" size={14} />
            </span>
            <div>
              <strong>Incluidas en el MVP</strong>
              <small>Funcionalidades prioritarias de la primera versión</small>
            </div>
          </div>
          <b>{included.length}</b>
        </header>
        <div>
          {included.length ? (
            included.map(renderFeature)
          ) : (
            <p className="scope-empty">
              Aún no hay funcionalidades incluidas en el MVP.
            </p>
          )}
        </div>
      </div>
      <div className="scope-editor-section scope-editor-section--later">
        <header>
          <div>
            <span>
              <Icon name="clock" size={14} />
            </span>
            <div>
              <strong>Planificadas para después</strong>
              <small>Puedes incorporarlas a la primera versión</small>
            </div>
          </div>
          <b>{later.length}</b>
        </header>
        <div>
          {later.length ? (
            later.map(renderFeature)
          ) : (
            <p className="scope-empty">
              Todas las funcionalidades están incluidas en el MVP.
            </p>
          )}
        </div>
      </div>
      <div className="form-trace">
        <Icon name="info" />
        <p>
          Los cambios en el alcance no eliminan funcionalidades ni requisitos.
          Solo definen qué preparará KOSMO en la primera versión.
        </p>
      </div>
    </Modal>
  )
}

function RequirementsDrawer({
  actor,
  feature,
  actorNumber,
  featureNumber,
  onClose,
  onUpdate,
}: {
  actor: string
  feature: ActorGroup["features"][number]
  actorNumber: number
  featureNumber: number
  onClose: () => void
  onUpdate: (
    requirements: string[],
    states: Array<"proposed" | "confirmed" | "pending">,
  ) => void
}) {
  const [requirements, setRequirements] = useState(feature.requirements)
  const [states, setStates] =
    useState<Array<"proposed" | "confirmed" | "pending">>(
      feature.requirementStates?.length === feature.requirements.length
        ? feature.requirementStates
        : feature.requirements.map(() => "proposed"),
    )
  const [editingIndex, setEditingIndex] = useState<number | null>(null)
  const [questionIntent, setQuestionIntent] = useState("")
  const [questionCondition, setQuestionCondition] = useState("")
  const [questionOutcome, setQuestionOutcome] = useState("")
  const [documentEditing, setDocumentEditing] = useState(false)
  const requirementId = (index: number) =>
    `${actorNumber}.${featureNumber}.${index + 1}`
  const serializeDocument = (items: string[]) =>
    items
      .map(
        (requirement, index) => `## ${requirementId(index)}\n\n${requirement}`,
      )
      .join("\n\n---\n\n")
  const [documentValue, setDocumentValue] = useState(() =>
    serializeDocument(feature.requirements),
  )
  const [answer, setAnswer] = useState("")
  const updateState = (
    index: number,
    state: "proposed" | "confirmed" | "pending",
  ) => {
    const next = states.map((current, currentIndex) =>
      currentIndex === index ? state : current,
    )
    setStates(next)
    onUpdate(requirements, next)
  }
  const saveRequirement = (index: number) => {
    const nextValue = `**Actor:** ${actor}\n\n**Intención:** ${questionIntent}\n\n**Condición:** ${questionCondition}\n\n**Comportamiento esperado:** ${questionOutcome}\n\n**Resultado observable:** El usuario reconoce el resultado de la acción y sabe cómo continuar.\n\n**Criterio de aceptación:** Comprobemos: bajo la condición indicada, la aplicación debe producir el comportamiento y resultado descritos. ¿Correcto?`
    const next = requirements.map((requirement, currentIndex) =>
      currentIndex === index ? nextValue : requirement,
    )
    setRequirements(next)
    setEditingIndex(null)
    const nextStates = states.map((state, currentIndex) =>
      currentIndex === index ? "confirmed" as const : state,
    )
    setStates(nextStates)
    onUpdate(next, nextStates)
  }
  const removeRequirement = (index: number) => {
    const nextRequirements = requirements.filter(
      (_, currentIndex) => currentIndex !== index,
    )
    const nextStates = states.filter(
      (_, currentIndex) => currentIndex !== index,
    )
    setRequirements(nextRequirements)
    setStates(nextStates)
    onUpdate(nextRequirements, nextStates)
  }
  const saveDocument = () => {
    const nextRequirements = documentValue
      .split(/\n\n---\n\n/)
      .map((block) => block.replace(/^##\s+[0-9.]+\s*\n+/, "").trim())
      .filter(Boolean)
    const nextStates = nextRequirements.map(
      (_, index) => states[index] ?? "proposed",
    )
    setRequirements(nextRequirements)
    setStates(nextStates)
    setDocumentEditing(false)
    onUpdate(nextRequirements, nextStates)
  }
  const confirmed = states.filter((state) => state === "confirmed").length
  const pending = states.filter((state) => state === "pending").length
  return (
    <section
      className="requirements-drawer"
      role="dialog"
      aria-modal="true"
      aria-label={`Requisitos de ${feature.name}`}
    >
      <header>
        <div>
          <span>
            <Icon name="document" />
          </span>
          <div>
            <small>{actor}</small>
            <strong>{feature.name}</strong>
            <p>
              {requirements.length} requisitos · {confirmed} confirmados ·{" "}
              {pending} pendientes
            </p>
          </div>
        </div>
        <div className="requirements-drawer__actions">
          <Button
            variant="secondary"
            icon="edit"
            onClick={() => {
              setDocumentValue(serializeDocument(requirements))
              setDocumentEditing(true)
            }}
          >
            Editar documento
          </Button>
          <Button
            variant="ghost"
            onClick={() => {
              const next = states.map(() => "pending" as const)
              setStates(next)
              onUpdate(requirements, next)
            }}
          >
            Marcar pendientes
          </Button>
          <Button
            variant="soft"
            icon="spark"
            onClick={() => {
              const nextRequirements = buildCanonicalRequirements(
                actor,
                feature.name,
                feature.description,
              )
              const nextStates = nextRequirements.map(() => "proposed" as const)
              setRequirements(nextRequirements)
              setStates(nextStates)
              setDocumentValue(serializeDocument(nextRequirements))
              onUpdate(nextRequirements, nextStates)
            }}
          >
            Regenerar propuesta
          </Button>
          <Button
            onClick={() => {
              const next = states.map(() => "confirmed" as const)
              setStates(next)
              onUpdate(requirements, next)
            }}
          >
            Confirmar todos
          </Button>
          <button
            className="icon-button"
            onClick={onClose}
            aria-label="Cerrar editor"
          >
            <Icon name="close" />
          </button>
        </div>
      </header>
      <div className="requirements-drawer__content">
        <aside>
          <p>Requisitos</p>
          {requirements.map((requirement, index) => (
            <button
              key={`${requirement}-${index}`}
              onClick={() =>
                document
                  .getElementById(`requirement-${index}`)
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              <span>{requirementId(index)}</span>
              <small>
                {requirement
                  .match(/\*\*Intención:\*\*\s*([^\n]+)/)?.[1]
                  ?.slice(0, 38) || "Requisito"}
              </small>
              <i className={`requirement-state-dot ${states[index]}`} />
            </button>
          ))}
        </aside>
        <main>
          {documentEditing ? (
            <div className="whole-requirement-editor">
              <div>
                <div>
                  <p className="eyebrow">Documento completo</p>
                  <h3>Requisitos de {feature.name}</h3>
                </div>
                <div>
                  <Button
                    variant="ghost"
                    onClick={() => setDocumentEditing(false)}
                  >
                    Cancelar
                  </Button>
                  <Button onClick={saveDocument}>Guardar documento</Button>
                </div>
              </div>
              <MarkdownEditor
                value={documentValue}
                onChange={setDocumentValue}
              />
              <p>
                <Icon name="info" size={13} /> Conserva cada encabezado numérico
                y separa los requisitos con una línea <strong>---</strong>.
              </p>
            </div>
          ) : (
            <>
              {!requirements.length && (
                <div className="requirements-empty">
                  <Icon name="document" />
                  <h3>Aún no hay requisitos</h3>
                  <p>
                    Pide a KOSMO una propuesta para comenzar y revísala antes de
                    confirmar.
                  </p>
                  <Button
                    variant="soft"
                    icon="spark"
                    onClick={() => {
                      const next = buildCanonicalRequirements(
                        actor,
                        feature.name,
                        feature.description,
                      )
                      const nextStates = next.map(() => "proposed" as const)
                      setRequirements(next)
                      setStates(nextStates)
                      setDocumentValue(serializeDocument(next))
                      onUpdate(next, nextStates)
                    }}
                  >
                    Generar propuesta
                  </Button>
                </div>
              )}
              {requirements.map((requirement, index) => (
                <article
                  className="requirement-card"
                  id={`requirement-${index}`}
                  key={`${requirement}-${index}`}
                >
                  <header>
                    <div>
                      <span>{requirementId(index)}</span>
                      <h3>
                        {requirement
                          .match(/\*\*Intención:\*\*\s*([^\n]+)/)?.[1]
                          ?.slice(0, 70) || `Requisito de ${feature.name}`}
                      </h3>
                    </div>
                    <Status
                      type={
                        states[index] === "confirmed" ? "confirmed" : "pending"
                      }
                    >
                      {states[index] === "confirmed"
                        ? "Confirmado por ti"
                        : states[index] === "pending"
                          ? "Pendiente"
                          : "Propuesto por KOSMO"}
                    </Status>
                  </header>
                  {editingIndex === index ? (
                    <div className="requirement-edit">
                      <div className="guided-questions">
                        <div>
                          <span>1</span>
                          <Field
                            label="¿Qué quieres lograr?"
                            value={questionIntent}
                            onChange={setQuestionIntent}
                            multiline
                            placeholder="Ej. Reservar un horario disponible sin crear conflictos."
                          />
                        </div>
                        <div>
                          <span>2</span>
                          <Field
                            label="¿Cuándo aplica?"
                            value={questionCondition}
                            onChange={setQuestionCondition}
                            multiline
                            placeholder="Ej. Cuando el cliente ha elegido barbero, fecha y hora."
                          />
                        </div>
                        <div>
                          <span>3</span>
                          <Field
                            label="¿Qué debe pasar y cómo lo notarías?"
                            value={questionOutcome}
                            onChange={setQuestionOutcome}
                            multiline
                            placeholder="Ej. La cita se registra y el horario deja de estar disponible."
                          />
                        </div>
                      </div>
                      <div>
                        <Button
                          variant="ghost"
                          onClick={() => setEditingIndex(null)}
                        >
                          Cancelar
                        </Button>
                        <Button
                          disabled={
                            !questionIntent.trim() ||
                            !questionCondition.trim() ||
                            !questionOutcome.trim()
                          }
                          onClick={() => saveRequirement(index)}
                        >
                          Guardar corrección
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="requirement-markdown">
                        <RenderedMarkdown value={requirement} />
                      </div>
                      <div className="acceptance-check">
                        <small>Comprobemos</small>
                        <p>
                          Si se cumple el contexto descrito y{" "}
                          {actor.toLowerCase()} realiza esta acción, la
                          aplicación debe producir un resultado visible y
                          verificable. ¿Es correcto?
                        </p>
                      </div>
                      {states[index] === "pending" && (
                        <div className="micro-question">
                          <Icon name="info" />
                          <div>
                            <strong>Necesito una aclaración</strong>
                            <p>
                              Para “{feature.name}”, ¿qué debería pasar en el
                              caso excepcional que todavía no está definido?
                            </p>
                            <div>
                              <input
                                value={answer}
                                onChange={(event) =>
                                  setAnswer(event.target.value)
                                }
                                placeholder="Respóndelo con tus palabras o déjalo para después"
                              />
                              <Button
                                variant="secondary"
                                disabled={!answer.trim()}
                                onClick={() => {
                                  setAnswer("")
                                  updateState(index, "proposed")
                                }}
                              >
                                Incorporar respuesta
                              </Button>
                            </div>
                          </div>
                        </div>
                      )}
                      <footer>
                        <Button
                          variant="ghost"
                          onClick={() => updateState(index, "confirmed")}
                        >
                          Confirmar
                        </Button>
                        <Button
                          variant="ghost"
                          onClick={() => {
                            setQuestionIntent(
                              requirement
                                .split("·")[1]
                                ?.split("\n")[0]
                                ?.trim() || "",
                            )
                            setQuestionCondition("")
                            setQuestionOutcome("")
                            setEditingIndex(index)
                          }}
                        >
                          Corregir
                        </Button>
                        <Button
                          variant="ghost"
                          onClick={() => updateState(index, "pending")}
                        >
                          No lo sé todavía
                        </Button>
                        <button
                          className="discard-requirement"
                          onClick={() => removeRequirement(index)}
                        >
                          Descartar
                        </button>
                      </footer>
                    </>
                  )}
                </article>
              ))}
            </>
          )}
        </main>
      </div>
    </section>
  )
}

function Workspace({
  onHome,
  initialStage,
}: {
  onHome: () => void
  initialStage: number
}) {
  const [stage, setStage] = useState(initialStage)
  const [collapsed, setCollapsed] = useState(false)
  const [drawer, setDrawer] = useState(false)
  const [history, setHistory] = useState(false)
  const [businessDocument, setBusinessDocument] = useState(
    initialBusinessDocument,
  )
  const [savedBusinessDocument, setSavedBusinessDocument] = useState(
    initialBusinessDocument,
  )
  const [businessStatus, setBusinessStatus] = useState<DocumentStatus>(
    initialStage > 0 ? "approved" : "review",
  )
  const [autoSaveHistory, setAutoSaveHistory] = useState<{
    detail: string
    time: string
  }[]>([])
  const [businessEditing, setBusinessEditing] = useState(false)
  const [businessConfirmed, setBusinessConfirmed] = useState(initialStage > 0)
  const [projectContent, setProjectContent] = useState(stageContent)
  const [groups, setGroups] = useState(initialActorGroups)
  const [editing, setEditing] = useState<number | null>(null)
  const [editValue, setEditValue] = useState("")
  const [entityTarget, setEntityTarget] = useState<EntityTarget | null>(null)
  const [draftTitle, setDraftTitle] = useState("")
  const [draftBody, setDraftBody] = useState("")
  const [draftExtra, setDraftExtra] = useState("")
  const [draftMvp, setDraftMvp] = useState(true)
  const [showAlternatives, setShowAlternatives] = useState(false)
  const [scopeReview, setScopeReview] = useState(false)
  const [progressOpen, setProgressOpen] = useState(false)
  const [requirementTarget, setRequirementTarget] = useState<{
    actorIndex: number
    featureIndex: number
  } | null>(null)
  const [stageHealth, setStageHealth] = useState(false)
  const [validation, setValidation] = useState(false)
  const [toast, setToast] = useState(false)
  const [prepared, setPrepared] = useState(false)
  const content = projectContent[stage]
  const actorShare = groups.length ? 100 / groups.length : 0
  const actorProgress = groups.map((group) => {
    const features = group.features.map((feature) => ({
      name: feature.name,
      progress:
        (feature.name.trim() && feature.description.trim() ? 50 : 0) +
        (feature.requirements.length > 0 ? 50 : 0),
      requirements: feature.requirements.length,
    }))
    const progress =
      group.status === "confirmed" && features.length
        ? Math.round(
            features.reduce((total, feature) => total + feature.progress, 0) /
              features.length,
          )
        : 0
    return {
      actor: group.actor,
      progress,
      features,
      contribution: (progress / 100) * actorShare,
    }
  })
  const stageTwoProgress = Math.round(
    actorProgress.reduce((total, actor) => total + actor.contribution, 0),
  )
  const stageFeatures = groups.flatMap((group) => group.features)
  const mvpFeatures = stageFeatures.filter((feature) => feature.mvp)
  const stageRequirementStates = stageFeatures.flatMap((feature) =>
    feature.requirementStates?.length === feature.requirements.length
      ? feature.requirementStates
      : feature.requirements.map(() => "proposed" as const),
  )
  const pendingRequirements = stageRequirementStates.filter(
    (state) => state === "pending",
  ).length
  const proposedRequirements = stageRequirementStates.filter(
    (state) => state === "proposed",
  ).length
  const unreviewedMvp = mvpFeatures.reduce(
    (total, feature) =>
      total +
      (feature.requirementStates?.length === feature.requirements.length
        ? feature.requirementStates.filter((state) => state !== "confirmed")
            .length
        : feature.requirements.length),
    0,
  )
  const completion =
    stage === 0
      ? businessConfirmed
        ? 100
        : 80
      : stage === 1
        ? stageTwoProgress
        : 58
  useEffect(() => {
    if (!businessEditing || businessDocument === savedBusinessDocument) return
    const timer = window.setTimeout(() => {
      setSavedBusinessDocument(businessDocument)
      setBusinessConfirmed(false)
      setBusinessStatus("review")
      setAutoSaveHistory((current) =>
        [
          {
            detail:
              "Se guardaron automáticamente los cambios del documento del negocio.",
            time: new Date().toLocaleTimeString("es", {
              hour: "2-digit",
              minute: "2-digit",
            }),
          },
          ...current,
        ].slice(0, 4),
      )
    }, 800)
    return () => window.clearTimeout(timer)
  }, [businessDocument, businessEditing, savedBusinessDocument])
  const startEdit = (index: number) => {
    setEditing(index)
    setEditValue(content[index].body)
  }
  const openEntityEditor = (target: EntityTarget) => {
    const group = groups[target.actorIndex]
    setEntityTarget(target)
    setShowAlternatives(false)
    setDraftExtra("")
    if (target.kind === "actor") {
      setDraftTitle(target.actorIndex === -1 ? "" : group.actor)
      setDraftBody(target.actorIndex === -1 ? "" : group.need)
      setDraftMvp(true)
      return
    }
    const feature =
      target.featureIndex === -1
        ? null
        : group.features[target.featureIndex ?? 0]
    if (target.kind === "feature") {
      setDraftTitle(feature?.name ?? "")
      setDraftBody(feature?.description ?? "")
      setDraftMvp(feature?.mvp ?? true)
      return
    }
    const requirement =
      target.requirementIndex === -1
        ? ""
        : (feature?.requirements[target.requirementIndex ?? 0] ?? "")
    const [identifier, ...statement] = requirement.split(" · ")
    setDraftTitle(
      identifier ||
        `REQ-${String(groups.flatMap((item) => item.features.flatMap((value) => value.requirements)).length + 1).padStart(2, "0")}`,
    )
    setDraftBody(statement.join(" · "))
    setDraftExtra("")
    setDraftMvp(feature?.mvp ?? true)
  }
  const saveEntity = () => {
    if (!entityTarget) return
    if (entityTarget.kind === "actor" && entityTarget.actorIndex === -1) {
      setGroups((current) => [
        ...current,
        {
          actor: draftTitle,
          need: draftBody,
          status: "confirmed",
          capabilityText: "",
          segmentationStarted: false,
          segmentationConfirmed: false,
          features: [],
        },
      ])
      setEntityTarget(null)
      setToast(true)
      return
    }
    setGroups((current) =>
      current.map((group, actorIndex) => {
        if (actorIndex !== entityTarget.actorIndex) return group
        if (entityTarget.kind === "actor")
          return {
            ...group,
            actor: draftTitle,
            need: draftBody,
            status: "confirmed" as const,
          }
        if (entityTarget.kind === "feature") {
          const nextFeature = {
            name: draftTitle,
            description: draftBody,
            mvp: draftMvp,
            requirements:
              entityTarget.featureIndex === -1
                ? buildCanonicalRequirements(group.actor, draftTitle, draftBody)
                : group.features[entityTarget.featureIndex ?? 0].requirements,
            requirementStates:
              entityTarget.featureIndex === -1
                ? [
                    "proposed",
                    "proposed",
                    "proposed",
                  ] as Array<"proposed" | "confirmed" | "pending">
                : group.features[entityTarget.featureIndex ?? 0]
                    .requirementStates,
          }
          return {
            ...group,
            features:
              entityTarget.featureIndex === -1
                ? [...group.features, nextFeature]
                : group.features.map((feature, index) =>
                    index === entityTarget.featureIndex ? nextFeature : feature,
                  ),
          }
        }
        const featureIndex = entityTarget.featureIndex ?? 0
        const statement = `${draftTitle} · ${draftBody}${
          draftExtra ? ` Criterio: ${draftExtra}` : ""
        }`
        return {
          ...group,
          features: group.features.map((feature, index) =>
            index !== featureIndex
              ? feature
              : {
                  ...feature,
                  requirements:
                    entityTarget.requirementIndex === -1
                      ? [...feature.requirements, statement]
                      : feature.requirements.map(
                          (requirement, requirementIndex) =>
                            requirementIndex === entityTarget.requirementIndex
                              ? statement
                              : requirement,
                        ),
                },
          ),
        }
      }),
    )
    setEntityTarget(null)
    setToast(true)
  }
  const autocompleteEntity = () => {
    if (!entityTarget) return
    if (entityTarget.kind === "actor") {
      setDraftTitle(draftTitle || "Recepcionista")
      setDraftBody(
        "Necesita registrar citas solicitadas por teléfono, consultar la disponibilidad de los barberos y mantener organizada la agenda general.",
      )
    }
    if (entityTarget.kind === "feature") {
      setDraftTitle(draftTitle || "Reprogramar una cita")
      setDraftBody(
        "Cambiar una cita a otro horario disponible, conservando los datos del cliente y evitando cruces en la agenda.",
      )
    }
    if (entityTarget.kind === "requirement") {
      setDraftBody(
        "El sistema debe validar que el nuevo horario siga disponible antes de guardar el cambio.",
      )
      setDraftExtra(
        "Dada una cita existente, cuando se elige otro horario ocupado, entonces el cambio no se guarda y se explica el conflicto.",
      )
    }
  }
  const actorOutOfContext =
    entityTarget?.kind === "actor" &&
    draftTitle.trim().length > 2 &&
    !/(cliente|administr|barbero|recepcion|encargad)/i.test(draftTitle)
  const advanceStage = () => {
    if (stage < 2) {
      setStage(stage + 1)
      window.scrollTo({ top: 0, behavior: "smooth" })
    } else {
      setValidation(true)
    }
  }
  const advance = () => {
    if (stage === 0 && businessDocument !== savedBusinessDocument) {
      setBusinessEditing(true)
      requestAnimationFrame(() =>
        document
          .querySelector(".business-document")
          ?.scrollIntoView({ behavior: "smooth", block: "start" }),
      )
      return
    }
    if (stage === 0 && businessStatus !== "approved") return
    if (stage === 1) {
      setStageHealth(true)
      return
    }
    advanceStage()
  }
  const applyAssistantTask = () => {
    if (stage === 0) {
      const addition =
        "\n\n## Cancelaciones\nLas cancelaciones liberan el horario para que pueda reservarlo otro cliente. La anticipación mínima queda pendiente de confirmar."
      setBusinessDocument((current) => `${current}${addition}`)
      setSavedBusinessDocument((current) => `${current}${addition}`)
      setBusinessStatus("review")
      setBusinessConfirmed(false)
    } else if (stage === 1) {
      setGroups((current) =>
        current.map((group, groupIndex) =>
          groupIndex !== 0
            ? group
            : {
                ...group,
                features: group.features.map((feature, featureIndex) =>
                  featureIndex !== 1
                    ? feature
                    : {
                        ...feature,
                        requirements: feature.requirements.map(
                          (requirement, requirementIndex) =>
                            requirementIndex !== 0
                              ? requirement
                              : "REQ-03 · Antes de guardar una reserva, el sistema verifica nuevamente que el horario del barbero siga disponible.",
                        ),
                      },
                ),
              },
        ),
      )
    }
    setToast(true)
  }

  return (
    <div className={`workspace ${drawer ? "workspace--drawer" : ""}`}>
      <Sidebar
        onHome={onHome}
        collapsed={collapsed}
        setCollapsed={() => setCollapsed(!collapsed)}
      />
      <div className="workspace-main">
        <header className="workspace-header">
          <div>
            <p>Barbería</p>
            <span>Guardado hace unos segundos</span>
          </div>
          <div>
            <Button
              variant="ghost"
              icon="clock"
              onClick={() => setHistory(true)}
            >
              Historial
            </Button>
            <Button
              variant="soft"
              icon="spark"
              onClick={() => setDrawer(!drawer)}
            >
              Abrir asistente
            </Button>
            <button className="avatar">AM</button>
          </div>
        </header>
        <div className="wizard-wrap" aria-label="Progreso del proyecto">
          <div className="wizard">
            {stages.map((item, index) => {
              const done = index < stage
              return (
                <div
                  className={`wizard-step ${index === stage ? "active" : ""} ${
                    done ? "done" : ""
                  }`}
                  aria-current={index === stage ? "step" : undefined}
                  key={item.label}
                >
                  <span className="step-number">
                    {done ? <Icon name="check" size={15} /> : index + 1}
                  </span>
                  <span>
                    <small>Etapa {index + 1}</small>
                    <strong>{item.label}</strong>
                  </span>
                  {index < 2 && <i />}
                </div>
              )
            })}
          </div>
        </div>
        <main className="document-shell">
          <div className="stage-navigation">
            <div>
              <span>Etapa {stage + 1} de 3</span>
              <strong>{completion}% completado</strong>
            </div>
            <div>
              <Button
                variant="ghost"
                icon="back"
                onClick={() => (stage > 0 ? setStage(stage - 1) : onHome())}
              >
                {stage > 0 ? "Etapa anterior" : "Proyectos"}
              </Button>
              {stage === 0 && businessStatus !== "approved" && (
                <span className="approval-hint">
                  <Icon name="info" size={13} /> Aprueba el documento para
                  continuar
                </span>
              )}
              <Button
                onClick={advance}
                disabled={stage === 0 && businessStatus !== "approved"}
              >
                {stage < 2
                  ? "Continuar a la siguiente etapa"
                  : "Revisar preparación"}{" "}
                <Icon name="arrow" size={16} />
              </Button>
            </div>
          </div>
          <div className="document-head">
            <div>
              <p className="eyebrow">Etapa {stage + 1} de 3</p>
              <h1>{stages[stage].label}</h1>
              <p className="lead">
                {stage === 0
                  ? "Revisa que hayamos comprendido la idea, las personas y el problema."
                  : stage === 1
                    ? "Define con claridad qué podrán hacer las personas en la aplicación."
                    : "Comprueba cómo debe responder la aplicación en situaciones reales."}
              </p>
            </div>
            <div className="stage-progress-shell">
              <button
                className={`stage-progress ${
                  stage === 1 ? "stage-progress--interactive" : ""
                }`}
                onClick={() => stage === 1 && setProgressOpen(!progressOpen)}
                disabled={stage !== 1}
                aria-expanded={stage === 1 ? progressOpen : undefined}
              >
                <div>
                  <span>Progreso de la etapa</span>
                  <strong>{completion}%</strong>
                </div>
                <div className="progress-track">
                  <span style={{ width: `${completion}%` }} />
                </div>
                {stage === 1 && (
                  <small>
                    Ver desglose <Icon name="chevron" size={12} />
                  </small>
                )}
              </button>
              {stage === 1 && progressOpen && (
                <div className="progress-popover">
                  <header>
                    <div>
                      <strong>Progreso por actor</strong>
                      <small>
                        Cada actor aporta{" "}
                        {actorShare.toFixed(groups.length === 3 ? 1 : 0)}% del
                        total
                      </small>
                    </div>
                    <button
                      className="icon-button"
                      onClick={() => setProgressOpen(false)}
                      aria-label="Cerrar desglose"
                    >
                      <Icon name="close" size={16} />
                    </button>
                  </header>
                  <div className="progress-popover__body">
                    {actorProgress.map((actor) => (
                      <section className="actor-progress" key={actor.actor}>
                        <div className="actor-progress__head">
                          <div>
                            <span>
                              <Icon name="user" size={13} />
                            </span>
                            <strong>{actor.actor}</strong>
                          </div>
                          <div>
                            <b>{actor.progress}%</b>
                            <small>
                              aporta {actor.contribution.toFixed(0)}%
                            </small>
                          </div>
                        </div>
                        <div className="actor-progress__bar">
                          <span style={{ width: `${actor.progress}%` }} />
                        </div>
                      </section>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
          {stage === 2 && (
            <div className="notice notice--info">
              <Icon name="info" />
              <div>
                <strong>Puedes continuar con pendientes no críticos</strong>
                <p>Te los recordaremos antes de preparar la implementación.</p>
              </div>
            </div>
          )}
          <div className="document-layout">
            <aside className="stage-index">
              <p>En esta etapa</p>
              {stages[stage].sections.map((section, index) => (
                <button
                  key={section}
                  onClick={() => {
                    if (stage === 0 && businessEditing)
                      setBusinessEditing(false)
                    requestAnimationFrame(() =>
                      document
                        .getElementById(`section-${stage}-${index}`)
                        ?.scrollIntoView({
                          behavior: "smooth",
                          block: "start",
                        }),
                    )
                  }}
                >
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {section}
                </button>
              ))}
            </aside>
            <div className="document-column">
              {stage === 0 ? (
                <StageOneDocument
                  value={businessDocument}
                  savedValue={savedBusinessDocument}
                  onChange={(value) => {
                    setBusinessDocument(value)
                    setBusinessStatus("review")
                  }}
                  onSave={() => {
                    setSavedBusinessDocument(businessDocument)
                    setBusinessConfirmed(false)
                    setBusinessStatus("review")
                  }}
                  editing={businessEditing}
                  setEditing={(value) => {
                    setBusinessEditing(value)
                    if (value) {
                      setBusinessStatus("review")
                      setBusinessConfirmed(false)
                    }
                  }}
                  status={businessStatus}
                  onStatusChange={(value) => {
                    setBusinessStatus(value)
                    setBusinessConfirmed(value === "approved")
                  }}
                />
              ) : stage === 1 ? (
                <StageTwoDocument
                  groups={groups}
                  setGroups={setGroups}
                  onEdit={() => setScopeReview(true)}
                  onEntityEdit={openEntityEditor}
                  onOpenRequirements={(actorIndex, featureIndex) =>
                    setRequirementTarget({ actorIndex, featureIndex })
                  }
                />
              ) : (
                <div className="document">
                  {content.map((section, index) => (
                    <article
                      className="document-section"
                      id={`section-${stage}-${index}`}
                      key={section.title}
                    >
                      <div className="section-number">
                        {String(index + 1).padStart(2, "0")}
                      </div>
                      <div className="section-content">
                        <div className="section-title">
                          <div>
                            <h2>{section.title}</h2>
                            <Status type={section.status}>
                              {section.status === "confirmed"
                                ? "Confirmado"
                                : "Pendiente"}
                            </Status>
                          </div>
                          <button
                            className="edit-button"
                            onClick={() => startEdit(index)}
                          >
                            <Icon name="edit" size={16} /> Editar
                          </button>
                        </div>
                        <p>{section.body}</p>
                        <footer>
                          <span
                            className={
                              section.status === "pending" ? "meta-pending" : ""
                            }
                          >
                            {section.meta}
                          </span>
                          {section.meta.includes("Derivad") && (
                            <button>
                              Ver origen <Icon name="arrow" size={14} />
                            </button>
                          )}
                        </footer>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
      {drawer && (
        <AiDrawer
          stage={stage}
          onClose={() => setDrawer(false)}
          onApplyTask={applyAssistantTask}
        />
      )}
      {requirementTarget && (
        <RequirementsDrawer
          actor={groups[requirementTarget.actorIndex].actor}
          feature={
            groups[requirementTarget.actorIndex].features[
              requirementTarget.featureIndex
            ]
          }
          actorNumber={requirementTarget.actorIndex + 1}
          featureNumber={requirementTarget.featureIndex + 1}
          onClose={() => setRequirementTarget(null)}
          onUpdate={(requirements, requirementStates) =>
            setGroups((current) =>
              current.map((group, actorIndex) =>
                actorIndex !== requirementTarget.actorIndex
                  ? group
                  : {
                      ...group,
                      features: group.features.map((feature, featureIndex) =>
                        featureIndex === requirementTarget.featureIndex
                          ? { ...feature, requirements, requirementStates }
                          : feature,
                      ),
                    },
              ),
            )
          }
        />
      )}
      {stageHealth && (
        <Modal
          wide
          eyebrow="Etapa 2 · Antes de continuar"
          title="Resumen de salud"
          onClose={() => setStageHealth(false)}
          footer={
            <>
              <Button variant="ghost" onClick={() => setStageHealth(false)}>
                Seguir revisando
              </Button>
              <Button
                onClick={() => {
                  setStageHealth(false)
                  advanceStage()
                  setToast(true)
                }}
              >
                {unreviewedMvp > 0
                  ? "Continuar de todos modos"
                  : "Continuar a la Etapa 3"}
              </Button>
            </>
          }
        >
          <p className="modal-intro">
            Comprueba el alcance y decide conscientemente si quieres avanzar con
            información pendiente.
          </p>
          <div className="health-summary">
            <div>
              <span>
                <Icon name="user" />
              </span>
              <strong>
                {groups.filter((group) => group.status === "confirmed").length}
              </strong>
              <p>Actores confirmados</p>
            </div>
            <div>
              <span>
                <Icon name="layers" />
              </span>
              <strong>{stageFeatures.length}</strong>
              <p>Funcionalidades · {mvpFeatures.length} en MVP</p>
            </div>
            <div>
              <span>
                <Icon name="document" />
              </span>
              <strong>{stageRequirementStates.length}</strong>
              <p>Requisitos · {pendingRequirements} pendientes</p>
            </div>
          </div>
          <div className="health-actions">
            <Button
              variant="secondary"
              icon="edit"
              onClick={() => {
                setStageHealth(false)
                setScopeReview(true)
              }}
            >
              Revisar alcance del MVP
            </Button>
          </div>
          {unreviewedMvp > 0 && (
            <div className="notice notice--info">
              <Icon name="info" />
              <div>
                <strong>
                  {unreviewedMvp} requisitos del MVP todavía no han sido
                  confirmados
                </strong>
                <p>
                  {proposedRequirements} fueron propuestos por KOSMO y{" "}
                  {pendingRequirements} están pendientes. Puedes revisar ahora o
                  avanzar dejando registrada esta decisión.
                </p>
              </div>
            </div>
          )}
        </Modal>
      )}
      {history && (
        <Modal
          wide
          eyebrow="Trazabilidad del proyecto"
          title="Historial de actividad"
          onClose={() => setHistory(false)}
          footer={
            <Button onClick={() => setHistory(false)}>Cerrar historial</Button>
          }
        >
          <p className="modal-intro">
            Los cambios están agrupados por etapa e identifican el artefacto
            exacto que fue modificado.
          </p>
          <div className="history-filters">
            <button className="active">Todas las etapas</button>
            <button>Etapa 1</button>
            <button>Etapa 2</button>
          </div>
          <div className="project-history">
            <section className="history-stage-group">
              <header>
                <span>01</span>
                <div>
                  <strong>Comprender el negocio</strong>
                  <small>
                    {autoSaveHistory.length + 2} cambios registrados
                  </small>
                </div>
              </header>
              {autoSaveHistory.map((entry, index) => (
                <div className="history-entry" key={`${entry.time}-${index}`}>
                  <span className="timeline-dot" />
                  <div>
                    <span className="artifact-label">
                      <Icon name="document" size={12} /> Documento del negocio
                    </span>
                    <strong>Contenido editado</strong>
                    <p>{entry.detail}</p>
                    <small>Hoy, {entry.time} · Andrés</small>
                  </div>
                </div>
              ))}
              <div className="history-entry">
                <span className="timeline-dot" />
                <div>
                  <span className="artifact-label">
                    <Icon name="document" size={12} /> Documento del negocio
                  </span>
                  <strong>Estado cambiado a aprobado</strong>
                  <p>
                    La Etapa 1 quedó confirmada antes de definir la aplicación.
                  </p>
                  <small>Hoy, 10:26 · Andrés</small>
                </div>
              </div>
              <div className="history-entry">
                <span className="timeline-dot timeline-dot--ai" />
                <div>
                  <span className="artifact-label">
                    <Icon name="spark" size={12} /> Resumen inicial
                  </span>
                  <strong>Primer contenido estructurado</strong>
                  <p>
                    KOSMO organizó la idea inicial de la agenda para la
                    barbería.
                  </p>
                  <small>Hoy, 10:18 · KOSMO</small>
                </div>
              </div>
            </section>
            <section className="history-stage-group">
              <header>
                <span>02</span>
                <div>
                  <strong>Lo que hará la aplicación</strong>
                  <small>2 cambios registrados</small>
                </div>
              </header>
              <div className="history-entry">
                <span className="timeline-dot" />
                <div>
                  <span className="artifact-label">
                    <Icon name="check" size={12} /> Requisito · REQ-03
                  </span>
                  <strong>Se aclaró la reserva sin cruces</strong>
                  <p>Clientes → Reservar una cita → REQ-03.</p>
                  <small>Hoy, 10:42 · Cambio aprobado</small>
                </div>
              </div>
              <div className="history-entry">
                <span className="timeline-dot timeline-dot--ai" />
                <div>
                  <span className="artifact-label">
                    <Icon name="layers" size={12} /> Alcance del MVP
                  </span>
                  <strong>KOSMO explicó la prioridad</strong>
                  <p>
                    Se aclaró qué funcionalidades pertenecen a la primera
                    versión.
                  </p>
                  <small>Hoy, 10:31 · Consulta</small>
                </div>
              </div>
            </section>
          </div>
        </Modal>
      )}
      {editing !== null && (
        <Modal
          eyebrow={`Etapa ${stage + 1} · ${stages[stage].short}`}
          title={`Editar ${content[editing].title.toLowerCase()}`}
          onClose={() => setEditing(null)}
          footer={
            <>
              <Button variant="ghost" onClick={() => setEditing(null)}>
                Cancelar
              </Button>
              <Button
                onClick={() => {
                  setProjectContent((current) =>
                    current.map((stageItems, stageIndex) =>
                      stageIndex === stage
                        ? stageItems.map((section, sectionIndex) =>
                            sectionIndex === editing
                              ? {
                                  ...section,
                                  body: editValue,
                                  status: "confirmed" as const,
                                  meta: "Actualizado y confirmado por ti",
                                }
                              : section,
                          )
                        : stageItems,
                    ),
                  )
                  setEditing(null)
                  setToast(true)
                }}
              >
                Guardar cambios
              </Button>
            </>
          }
        >
          <div className="notice notice--neutral">
            <Icon name="info" />
            <p>
              Este cambio solo actualizará esta sección. Te avisaremos si puede
              afectar a otras.
            </p>
          </div>
          <div className="ai-form-assist">
            <div>
              <Icon name="spark" />
              <span>
                <strong>Asistencia de KOSMO</strong>
                <small>
                  Puede completar o mejorar el texto sin aplicarlo
                  automáticamente.
                </small>
              </span>
            </div>
            <Button
              variant="soft"
              icon="spark"
              onClick={() =>
                setEditValue(
                  `${editValue} La información se presentará de forma clara y verificable.`,
                )
              }
            >
              Sugerir texto
            </Button>
          </div>
          {stage === 0 ? (
            <div className="editor-field">
              <div>
                <strong>Contenido de la sección</strong>
                <span>
                  Selecciona texto para darle formato o amplía el editor para
                  concentrarte.
                </span>
              </div>
              <MarkdownEditor value={editValue} onChange={setEditValue} />
            </div>
          ) : (
            <Field
              label="Información confirmada"
              value={editValue}
              onChange={setEditValue}
              multiline
              hint="Usa tus propias palabras. No necesitas emplear términos técnicos."
            />
          )}
          <div className="source-note">
            <Icon name="layers" />
            <div>
              <strong>Origen de esta información</strong>
              <p>Idea inicial y respuestas confirmadas por ti.</p>
            </div>
          </div>
        </Modal>
      )}
      {scopeReview && (
        <ScopeReviewModal
          groups={groups}
          onClose={() => setScopeReview(false)}
          onSave={(nextGroups) => {
            setGroups(nextGroups)
            setScopeReview(false)
            setToast(true)
          }}
        />
      )}
      {entityTarget && (
        <Modal
          wide
          eyebrow={`Etapa 2 · ${
            entityTarget.actorIndex === -1
              ? "Nuevo actor"
              : groups[entityTarget.actorIndex]?.actor
          }`}
          title={`${
            entityTarget.kind === "actor"
              ? entityTarget.actorIndex === -1
                ? "Crear una persona usuaria"
                : "Editar actor"
              : entityTarget.kind === "feature"
                ? entityTarget.featureIndex === -1
                  ? "Nueva funcionalidad"
                  : "Editar funcionalidad"
                : entityTarget.requirementIndex === -1
                  ? "Nuevo requisito"
                  : "Editar requisito"
          }`}
          onClose={() => setEntityTarget(null)}
          footer={
            <>
              <Button variant="ghost" onClick={() => setEntityTarget(null)}>
                Cancelar
              </Button>
              <Button
                disabled={!draftTitle.trim() || !draftBody.trim()}
                onClick={saveEntity}
              >
                {entityTarget.kind === "actor" && entityTarget.actorIndex === -1
                  ? "Crear actor"
                  : "Guardar cambios"}
              </Button>
            </>
          }
        >
          <div className="entity-context">
            <Icon name="layers" />
            <div>
              <strong>
                {entityTarget.kind === "actor"
                  ? entityTarget.actorIndex === -1
                    ? "Una persona que utilizará la aplicación"
                    : "Información del actor"
                  : entityTarget.kind === "feature"
                    ? `Funcionalidad para ${groups[entityTarget.actorIndex]?.actor}`
                    : `Requisito de ${groups[entityTarget.actorIndex]?.features[entityTarget.featureIndex ?? 0]?.name}`}
              </strong>
              <p>
                {entityTarget.kind === "actor" && entityTarget.actorIndex === -1
                  ? "Describe quién es y qué necesita conseguir. KOSMO puede proponerte una opción basada en el negocio."
                  : "Los cambios se guardan únicamente cuando los confirmas."}
              </p>
            </div>
          </div>
          <div className="ai-form-assist">
            <div>
              <Icon name="spark" />
              <span>
                <strong>
                  {entityTarget.kind === "actor"
                    ? "Propuesta contextual de KOSMO"
                    : "Completar con KOSMO"}
                </strong>
                <small>
                  Usa el contexto confirmado del proyecto para ayudarte.
                </small>
              </span>
            </div>
            <div className="ai-assist-actions">
              {entityTarget.kind !== "actor" && (
                <Button
                  variant="ghost"
                  onClick={() => setShowAlternatives(!showAlternatives)}
                >
                  Ver alternativas
                </Button>
              )}
              <Button variant="soft" icon="spark" onClick={autocompleteEntity}>
                {entityTarget.kind === "actor"
                  ? "Proponer actor"
                  : "Autocompletar"}
              </Button>
            </div>
          </div>
          {showAlternatives && (
            <div className="ai-alternatives">
              <p>Elige una alternativa para completar el formulario</p>
              <button
                onClick={() => {
                  setDraftTitle(
                    entityTarget.kind === "feature"
                      ? "Reprogramar una cita"
                      : draftTitle,
                  )
                  setDraftBody(
                    "Permitir cambios controlados en la agenda sin generar cruces ni perder la información ya registrada.",
                  )
                  setShowAlternatives(false)
                }}
              >
                <strong>Alternativa A · Control de agenda</strong>
                <span>
                  Prioriza evitar conflictos y conservar la información.
                </span>
                <Icon name="chevron" />
              </button>
              <button
                onClick={() => {
                  setDraftTitle(
                    entityTarget.kind === "feature"
                      ? "Gestionar cancelaciones"
                      : draftTitle,
                  )
                  setDraftBody(
                    "Permitir cancelar una cita y liberar automáticamente el horario para una nueva reserva.",
                  )
                  setShowAlternatives(false)
                }}
              >
                <strong>Alternativa B · Flexibilidad para el cliente</strong>
                <span>Prioriza cambios y cancelaciones sencillas.</span>
                <Icon name="chevron" />
              </button>
            </div>
          )}
          <Field
            label={
              entityTarget.kind === "actor"
                ? "Nombre del actor"
                : entityTarget.kind === "feature"
                  ? "Nombre de la funcionalidad"
                  : "Identificador"
            }
            value={draftTitle}
            onChange={setDraftTitle}
            placeholder={
              entityTarget.kind === "requirement" ? "Ej. REQ-10" : ""
            }
          />
          {actorOutOfContext && (
            <div className="context-warning">
              <Icon name="info" />
              <div>
                <strong>
                  Este actor no parece relacionado con la agenda de la barbería
                </strong>
                <p>
                  Puedes crearlo de todas formas, pero revisa si realmente
                  utilizará la aplicación o si pertenece a otro proceso.
                </p>
              </div>
            </div>
          )}
          <Field
            label={
              entityTarget.kind === "actor"
                ? "¿Qué necesita?"
                : entityTarget.kind === "feature"
                  ? "¿Qué podrá hacer?"
                  : "Comportamiento requerido"
            }
            value={draftBody}
            onChange={setDraftBody}
            multiline
            hint={
              entityTarget.kind === "requirement"
                ? "Debe ser concreto, verificable y estar relacionado con esta funcionalidad."
                : "Escríbelo en lenguaje simple. KOSMO lo estructurará sin cambiar su intención."
            }
          />
          {entityTarget.kind === "requirement" && (
            <Field
              label="Criterio de aceptación"
              value={draftExtra}
              onChange={setDraftExtra}
              multiline
              placeholder="Dado que…, cuando…, entonces…"
            />
          )}
          {entityTarget.kind === "feature" && (
            <div className="scope-choice">
              <div>
                <strong>Alcance de la funcionalidad</strong>
                <p>Define si KOSMO debe prepararla en la primera versión.</p>
              </div>
              <label>
                <input
                  type="checkbox"
                  checked={draftMvp}
                  onChange={() => setDraftMvp(!draftMvp)}
                />
                <span>
                  {draftMvp ? "Incluida en el MVP" : "Planificada para después"}
                </span>
              </label>
            </div>
          )}
          <div className="form-trace">
            <Icon name="info" />
            <p>
              {entityTarget.actorIndex === -1 ? (
                "Origen: documento del negocio de la barbería."
              ) : (
                <>
                  Origen: necesidad de{" "}
                  <strong>{groups[entityTarget.actorIndex]?.actor}</strong>.
                  Este vínculo se conservará para mantener la trazabilidad.
                </>
              )}
            </p>
          </div>
        </Modal>
      )}
      {validation && (
        <Modal
          wide
          eyebrow="Revisión final"
          title={
            prepared
              ? "Listo para el siguiente paso"
              : "Comprueba la preparación"
          }
          onClose={() => setValidation(false)}
          footer={
            prepared ? (
              <Button onClick={() => setValidation(false)}>
                Volver al documento
              </Button>
            ) : (
              <>
                <Button variant="ghost" onClick={() => setValidation(false)}>
                  Seguir revisando
                </Button>
                <Button onClick={() => setPrepared(true)}>
                  Preparar implementación
                </Button>
              </>
            )
          }
        >
          {prepared ? (
            <div className="future-result">
              <span>
                <Icon name="check" size={28} />
              </span>
              <h3>Las especificaciones están preparadas</h3>
              <p>
                Has llegado al final de esta iteración. La generación de
                software y su vista previa estarán disponibles en una fase
                futura de KOSMO.
              </p>
              <div className="notice notice--neutral">
                <Icon name="info" />
                <p>No se ha generado código ni realizado ningún despliegue.</p>
              </div>
            </div>
          ) : (
            <div className="review-list">
              <div>
                <span className="review-icon ok">
                  <Icon name="check" />
                </span>
                <div>
                  <strong>Negocio comprendido</strong>
                  <p>Idea, público, problema y meta confirmados.</p>
                </div>
                <Status type="confirmed">Completo</Status>
              </div>
              <div>
                <span className="review-icon ok">
                  <Icon name="check" />
                </span>
                <div>
                  <strong>Aplicación definida</strong>
                  <p>Actores, funcionalidades y requisitos revisados.</p>
                </div>
                <Status type="confirmed">Completo</Status>
              </div>
              <div>
                <span className="review-icon warn">
                  <Icon name="info" />
                </span>
                <div>
                  <strong>Regla sobre cancelaciones</strong>
                  <p>
                    No has definido con cuánto tiempo de anticipación se puede
                    cancelar una cita.
                  </p>
                </div>
                <Status type="pending">No crítico</Status>
              </div>
            </div>
          )}
        </Modal>
      )}
      {toast && (
        <div className="impact-toast">
          <span>
            <Icon name="check" />
          </span>
          <div>
            <strong>Cambio aplicado</strong>
            <p>Puede afectar a 2 especificaciones derivadas.</p>
          </div>
          <button onClick={() => setStage(2)}>Revisar ahora</button>
          <button className="icon-button" onClick={() => setToast(false)}>
            <Icon name="close" />
          </button>
        </div>
      )}
    </div>
  )
}

function App() {
  const [screen, setScreen] = useState<"home" | "workspace">("home")
  const [workspaceStart, setWorkspaceStart] = useState(1)
  const [newStep, setNewStep] = useState(0)
  const [account, setAccount] = useState(false)
  const [name, setName] = useState("")
  const [description, setDescription] = useState("")
  const [idea, setIdea] = useState("")
  const understood = useMemo(
    () =>
      idea ||
      "Quiero una aplicación para organizar las citas de mi barbería, evitar cruces y ver el rendimiento de barberos y horarios.",
    [idea],
  )
  return (
    <>
      {screen === "home" ? (
        <Home
          onOpen={() => {
            setWorkspaceStart(1)
            setScreen("workspace")
          }}
          onNew={() => setNewStep(1)}
          onAccount={() => setAccount(true)}
        />
      ) : (
        <Workspace
          key={workspaceStart}
          initialStage={workspaceStart}
          onHome={() => setScreen("home")}
        />
      )}
      {newStep === 1 && (
        <Modal
          eyebrow="Nuevo proyecto"
          title="Ponle un nombre a tu idea"
          onClose={() => setNewStep(0)}
          footer={
            <>
              <Button variant="ghost" onClick={() => setNewStep(0)}>
                Cancelar
              </Button>
              <Button disabled={!name.trim()} onClick={() => setNewStep(2)}>
                Continuar
              </Button>
            </>
          }
        >
          <Field
            label="Nombre del proyecto"
            value={name}
            onChange={setName}
            placeholder="Ej. Control de Inventario Ferretería"
          />
          <Field
            label="Descripción breve (opcional)"
            value={description}
            onChange={setDescription}
            placeholder="Una frase para reconocerlo más tarde"
          />
        </Modal>
      )}
      {newStep === 2 && (
        <Modal
          eyebrow="Cuéntanos tu idea"
          title="¿Qué te gustaría crear?"
          onClose={() => setNewStep(0)}
          footer={
            <>
              <Button variant="ghost" onClick={() => setNewStep(1)}>
                Atrás
              </Button>
              <Button disabled={!idea.trim()} onClick={() => setNewStep(3)}>
                Analizar idea
              </Button>
            </>
          }
        >
          <p className="modal-intro">
            Descríbela como se la contarías a otra persona. No necesitas conocer
            términos técnicos.
          </p>
          <Field
            label="Tu idea"
            value={idea}
            onChange={setIdea}
            multiline
            placeholder="Quiero crear una aplicación que…"
            hint="Incluye quién la usaría y qué problema te gustaría resolver, si lo sabes."
          />
          <div className="privacy-note">
            <Icon name="info" size={15} /> No incluyas información personal o
            confidencial.
          </div>
        </Modal>
      )}
      {newStep === 3 && (
        <Modal
          eyebrow="Una aclaración"
          title="¿Quién podrá gestionar la agenda?"
          onClose={() => setNewStep(0)}
          footer={
            <>
              <Button variant="ghost" onClick={() => setNewStep(2)}>
                Atrás
              </Button>
              <Button onClick={() => setNewStep(4)}>Continuar</Button>
            </>
          }
        >
          <p className="modal-intro">
            Tu idea es clara. Solo necesitamos confirmar este punto antes de
            preparar el resumen.
          </p>
          <div className="option-list">
            <label>
              <input type="radio" name="actor" defaultChecked />
              <span>
                <strong>El administrador de la barbería</strong>
                <small>Una persona organiza las citas de todo el equipo</small>
              </span>
            </label>
            <label>
              <input type="radio" name="actor" />
              <span>
                <strong>También cada barbero</strong>
                <small>
                  Cada profesional podrá consultar y organizar su agenda
                </small>
              </span>
            </label>
            <label>
              <input type="radio" name="actor" />
              <span>
                <strong>Aún no lo sé</strong>
                <small>Podrás definirlo más adelante</small>
              </span>
            </label>
          </div>
        </Modal>
      )}
      {newStep === 4 && (
        <Modal
          wide
          eyebrow="Esto es lo que entendimos"
          title="Revisa tu idea antes de continuar"
          onClose={() => setNewStep(0)}
          footer={
            <>
              <Button variant="ghost" onClick={() => setNewStep(2)}>
                Corregir idea
              </Button>
              <Button
                onClick={() => {
                  setWorkspaceStart(0)
                  setNewStep(0)
                  setScreen("workspace")
                }}
              >
                Confirmar y crear proyecto
              </Button>
            </>
          }
        >
          <div className="understood-grid">
            <div>
              <small>Tu idea</small>
              <p>{understood}</p>
            </div>
            <div>
              <small>Personas</small>
              <p>
                Clientes, barberos y la persona responsable de organizar la
                agenda.
              </p>
            </div>
            <div>
              <small>Problema</small>
              <p>
                Las citas pueden cruzarse y resulta difícil entender el
                rendimiento de personas y horarios.
              </p>
            </div>
            <div>
              <small>Lo que proponemos explorar</small>
              <p>
                Una agenda centralizada con reservas sin cruces y una vista
                clara de la actividad.
              </p>
            </div>
          </div>
          <div className="notice notice--info">
            <Icon name="info" />
            <p>
              Nada se construirá todavía. Podrás editar y confirmar cada parte
              en el workspace.
            </p>
          </div>
        </Modal>
      )}
      {account && (
        <Modal
          eyebrow="Preferencias"
          title="Cuenta"
          onClose={() => setAccount(false)}
          footer={<Button onClick={() => setAccount(false)}>Cerrar</Button>}
        >
          <div className="account-card">
            <span className="avatar avatar--large">AM</span>
            <div>
              <strong>Andrés Martínez</strong>
              <p>andres@ejemplo.com</p>
            </div>
          </div>
          <div className="future-options">
            <div>
              <Icon name="user" />
              <span>
                <strong>Datos de cuenta</strong>
                <small>Disponible próximamente</small>
              </span>
            </div>
            <div>
              <Icon name="layers" />
              <span>
                <strong>Seguridad</strong>
                <small>Disponible próximamente</small>
              </span>
            </div>
            <div>
              <Icon name="document" />
              <span>
                <strong>Claves de API</strong>
                <small>Disponible próximamente</small>
              </span>
            </div>
          </div>
        </Modal>
      )}
    </>
  )
}

export default App

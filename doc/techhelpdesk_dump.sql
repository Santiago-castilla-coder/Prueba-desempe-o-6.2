--
-- PostgreSQL database dump
--

\restrict MB0pduShI8224segouhHIZCQR7e4Jh25ZhCLGhftUYOQsBWzao1HQrb5VUKDyuI

-- Dumped from database version 15.14
-- Dumped by pg_dump version 15.14

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Name: public; Type: SCHEMA; Schema: -; Owner: santiago
--

-- *not* creating schema, since initdb creates it


ALTER SCHEMA public OWNER TO santiago;

--
-- Name: SCHEMA public; Type: COMMENT; Schema: -; Owner: santiago
--

COMMENT ON SCHEMA public IS '';


SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: categories; Type: TABLE; Schema: public; Owner: santiago
--

CREATE TABLE public.categories (
    id integer NOT NULL,
    name character varying(100) NOT NULL,
    description text
);


ALTER TABLE public.categories OWNER TO santiago;

--
-- Name: categories_id_seq; Type: SEQUENCE; Schema: public; Owner: santiago
--

CREATE SEQUENCE public.categories_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.categories_id_seq OWNER TO santiago;

--
-- Name: categories_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: santiago
--

ALTER SEQUENCE public.categories_id_seq OWNED BY public.categories.id;


--
-- Name: clients; Type: TABLE; Schema: public; Owner: santiago
--

CREATE TABLE public.clients (
    id integer NOT NULL,
    name character varying(120) NOT NULL,
    company character varying(150),
    contact_email character varying(150) NOT NULL,
    user_id integer
);


ALTER TABLE public.clients OWNER TO santiago;

--
-- Name: clients_id_seq; Type: SEQUENCE; Schema: public; Owner: santiago
--

CREATE SEQUENCE public.clients_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.clients_id_seq OWNER TO santiago;

--
-- Name: clients_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: santiago
--

ALTER SEQUENCE public.clients_id_seq OWNED BY public.clients.id;


--
-- Name: technicians; Type: TABLE; Schema: public; Owner: santiago
--

CREATE TABLE public.technicians (
    id integer NOT NULL,
    name character varying(120) NOT NULL,
    specialty character varying(150),
    availability boolean DEFAULT true NOT NULL,
    user_id integer
);


ALTER TABLE public.technicians OWNER TO santiago;

--
-- Name: technicians_id_seq; Type: SEQUENCE; Schema: public; Owner: santiago
--

CREATE SEQUENCE public.technicians_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.technicians_id_seq OWNER TO santiago;

--
-- Name: technicians_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: santiago
--

ALTER SEQUENCE public.technicians_id_seq OWNED BY public.technicians.id;


--
-- Name: tickets; Type: TABLE; Schema: public; Owner: santiago
--

CREATE TABLE public.tickets (
    id integer NOT NULL,
    title character varying(200) NOT NULL,
    description text NOT NULL,
    status character varying(20) DEFAULT 'OPEN'::character varying NOT NULL,
    priority character varying(20) DEFAULT 'LOW'::character varying NOT NULL,
    created_at timestamp without time zone DEFAULT now() NOT NULL,
    updated_at timestamp without time zone DEFAULT now() NOT NULL,
    "categoryId" integer,
    "clientId" integer,
    "technicianId" integer
);


ALTER TABLE public.tickets OWNER TO santiago;

--
-- Name: tickets_id_seq; Type: SEQUENCE; Schema: public; Owner: santiago
--

CREATE SEQUENCE public.tickets_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.tickets_id_seq OWNER TO santiago;

--
-- Name: tickets_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: santiago
--

ALTER SEQUENCE public.tickets_id_seq OWNED BY public.tickets.id;


--
-- Name: users; Type: TABLE; Schema: public; Owner: santiago
--

CREATE TABLE public.users (
    id integer NOT NULL,
    name character varying(120) NOT NULL,
    email character varying(150) NOT NULL,
    password character varying(255) NOT NULL,
    role character varying(20) NOT NULL,
    created_at timestamp without time zone DEFAULT now() NOT NULL,
    updated_at timestamp without time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.users OWNER TO santiago;

--
-- Name: users_id_seq; Type: SEQUENCE; Schema: public; Owner: santiago
--

CREATE SEQUENCE public.users_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.users_id_seq OWNER TO santiago;

--
-- Name: users_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: santiago
--

ALTER SEQUENCE public.users_id_seq OWNED BY public.users.id;


--
-- Name: categories id; Type: DEFAULT; Schema: public; Owner: santiago
--

ALTER TABLE ONLY public.categories ALTER COLUMN id SET DEFAULT nextval('public.categories_id_seq'::regclass);


--
-- Name: clients id; Type: DEFAULT; Schema: public; Owner: santiago
--

ALTER TABLE ONLY public.clients ALTER COLUMN id SET DEFAULT nextval('public.clients_id_seq'::regclass);


--
-- Name: technicians id; Type: DEFAULT; Schema: public; Owner: santiago
--

ALTER TABLE ONLY public.technicians ALTER COLUMN id SET DEFAULT nextval('public.technicians_id_seq'::regclass);


--
-- Name: tickets id; Type: DEFAULT; Schema: public; Owner: santiago
--

ALTER TABLE ONLY public.tickets ALTER COLUMN id SET DEFAULT nextval('public.tickets_id_seq'::regclass);


--
-- Name: users id; Type: DEFAULT; Schema: public; Owner: santiago
--

ALTER TABLE ONLY public.users ALTER COLUMN id SET DEFAULT nextval('public.users_id_seq'::regclass);


--
-- Data for Name: categories; Type: TABLE DATA; Schema: public; Owner: santiago
--

COPY public.categories (id, name, description) FROM stdin;
1	Software Incident	Issues related to software failures
2	Hardware Incident	Issues related to hardware
3	Request	General service request
\.


--
-- Data for Name: clients; Type: TABLE DATA; Schema: public; Owner: santiago
--

COPY public.clients (id, name, company, contact_email, user_id) FROM stdin;
1	Ana Torres	ACME Corp	ana@acme.com	3
2	Luis Gómez	Globant	luis@globant.com	4
3	Acme Corporation	Acme S.A.	support@acme.com	\N
\.


--
-- Data for Name: technicians; Type: TABLE DATA; Schema: public; Owner: santiago
--

COPY public.technicians (id, name, specialty, availability, user_id) FROM stdin;
1	Carlos Pérez	Software	f	2
\.


--
-- Data for Name: tickets; Type: TABLE DATA; Schema: public; Owner: santiago
--

COPY public.tickets (id, title, description, status, priority, created_at, updated_at, "categoryId", "clientId", "technicianId") FROM stdin;
1	Computer won't start	PC does not boot	OPEN	HIGH	2025-12-10 13:34:35.073322	2025-12-10 13:34:35.073322	2	1	1
2	Install antivirus	Need antivirus installed	IN_PROGRESS	MEDIUM	2025-12-10 13:34:35.073322	2025-12-10 13:34:35.073322	1	2	1
\.


--
-- Data for Name: users; Type: TABLE DATA; Schema: public; Owner: santiago
--

COPY public.users (id, name, email, password, role, created_at, updated_at) FROM stdin;
1	Admin User	admin@techhelpdesk.com	$2b$10$sgVd4FzrYjhg4rRoRoj.6.O3MKynO1/j8tbRz2sZNAnVOFjcjp3we	ADMIN	2025-12-10 13:34:35.043017	2025-12-10 13:34:35.043017
2	Carlos Pérez	carlos@techhelpdesk.com	$2b$10$9wYzpb4SgfNqWZinWcG5G.T354WFX2NS7WKAfh8ZRyEkkrqDo8N..	TECHNICIAN	2025-12-10 13:34:35.043017	2025-12-10 13:34:35.043017
3	Ana Torres	ana@techhelpdesk.com	$2b$10$1XxhfrTxEUdxt5WNnHvroOPLGI58tqSSLNSNSB5T3erTvo5A088PK	CLIENT	2025-12-10 13:34:35.043017	2025-12-10 13:34:35.043017
4	Luis Gómez	luis@techhelpdesk.com	$2b$10$V7FI9aQRS4glynH/4lq34OjBAxbz2Fibtgc/qvunBUjUhYNZNKIFS	CLIENT	2025-12-10 13:34:35.043017	2025-12-10 13:34:35.043017
5	Updated Name	newemail@example.com	$2b$10$C3hL1yFa2iE2F/Su3vNQMuOshNsAiSOAA9scynrD4eGJhcKrtgzli	CLIENT	2025-12-10 13:38:36.596944	2025-12-10 13:39:30.369149
\.


--
-- Name: categories_id_seq; Type: SEQUENCE SET; Schema: public; Owner: santiago
--

SELECT pg_catalog.setval('public.categories_id_seq', 3, true);


--
-- Name: clients_id_seq; Type: SEQUENCE SET; Schema: public; Owner: santiago
--

SELECT pg_catalog.setval('public.clients_id_seq', 3, true);


--
-- Name: technicians_id_seq; Type: SEQUENCE SET; Schema: public; Owner: santiago
--

SELECT pg_catalog.setval('public.technicians_id_seq', 1, true);


--
-- Name: tickets_id_seq; Type: SEQUENCE SET; Schema: public; Owner: santiago
--

SELECT pg_catalog.setval('public.tickets_id_seq', 2, true);


--
-- Name: users_id_seq; Type: SEQUENCE SET; Schema: public; Owner: santiago
--

SELECT pg_catalog.setval('public.users_id_seq', 5, true);


--
-- Name: categories PK_24dbc6126a28ff948da33e97d3b; Type: CONSTRAINT; Schema: public; Owner: santiago
--

ALTER TABLE ONLY public.categories
    ADD CONSTRAINT "PK_24dbc6126a28ff948da33e97d3b" PRIMARY KEY (id);


--
-- Name: tickets PK_343bc942ae261cf7a1377f48fd0; Type: CONSTRAINT; Schema: public; Owner: santiago
--

ALTER TABLE ONLY public.tickets
    ADD CONSTRAINT "PK_343bc942ae261cf7a1377f48fd0" PRIMARY KEY (id);


--
-- Name: users PK_a3ffb1c0c8416b9fc6f907b7433; Type: CONSTRAINT; Schema: public; Owner: santiago
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT "PK_a3ffb1c0c8416b9fc6f907b7433" PRIMARY KEY (id);


--
-- Name: technicians PK_b14514b23605f79475be53065b3; Type: CONSTRAINT; Schema: public; Owner: santiago
--

ALTER TABLE ONLY public.technicians
    ADD CONSTRAINT "PK_b14514b23605f79475be53065b3" PRIMARY KEY (id);


--
-- Name: clients PK_f1ab7cf3a5714dbc6bb4e1c28a4; Type: CONSTRAINT; Schema: public; Owner: santiago
--

ALTER TABLE ONLY public.clients
    ADD CONSTRAINT "PK_f1ab7cf3a5714dbc6bb4e1c28a4" PRIMARY KEY (id);


--
-- Name: clients REL_07a7a09b04e7b035c9d90cf498; Type: CONSTRAINT; Schema: public; Owner: santiago
--

ALTER TABLE ONLY public.clients
    ADD CONSTRAINT "REL_07a7a09b04e7b035c9d90cf498" UNIQUE (user_id);


--
-- Name: technicians REL_d86d7aa49aa7823f841ac49b0b; Type: CONSTRAINT; Schema: public; Owner: santiago
--

ALTER TABLE ONLY public.technicians
    ADD CONSTRAINT "REL_d86d7aa49aa7823f841ac49b0b" UNIQUE (user_id);


--
-- Name: categories UQ_8b0be371d28245da6e4f4b61878; Type: CONSTRAINT; Schema: public; Owner: santiago
--

ALTER TABLE ONLY public.categories
    ADD CONSTRAINT "UQ_8b0be371d28245da6e4f4b61878" UNIQUE (name);


--
-- Name: users UQ_97672ac88f789774dd47f7c8be3; Type: CONSTRAINT; Schema: public; Owner: santiago
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT "UQ_97672ac88f789774dd47f7c8be3" UNIQUE (email);


--
-- Name: clients FK_07a7a09b04e7b035c9d90cf4984; Type: FK CONSTRAINT; Schema: public; Owner: santiago
--

ALTER TABLE ONLY public.clients
    ADD CONSTRAINT "FK_07a7a09b04e7b035c9d90cf4984" FOREIGN KEY (user_id) REFERENCES public.users(id);


--
-- Name: tickets FK_18d92e4ad96cc89472968daf1e3; Type: FK CONSTRAINT; Schema: public; Owner: santiago
--

ALTER TABLE ONLY public.tickets
    ADD CONSTRAINT "FK_18d92e4ad96cc89472968daf1e3" FOREIGN KEY ("clientId") REFERENCES public.clients(id);


--
-- Name: tickets FK_47d11648238661a19175930d8f2; Type: FK CONSTRAINT; Schema: public; Owner: santiago
--

ALTER TABLE ONLY public.tickets
    ADD CONSTRAINT "FK_47d11648238661a19175930d8f2" FOREIGN KEY ("technicianId") REFERENCES public.technicians(id);


--
-- Name: technicians FK_d86d7aa49aa7823f841ac49b0ba; Type: FK CONSTRAINT; Schema: public; Owner: santiago
--

ALTER TABLE ONLY public.technicians
    ADD CONSTRAINT "FK_d86d7aa49aa7823f841ac49b0ba" FOREIGN KEY (user_id) REFERENCES public.users(id);


--
-- Name: tickets FK_f47458a36c743b14e0371b70a6e; Type: FK CONSTRAINT; Schema: public; Owner: santiago
--

ALTER TABLE ONLY public.tickets
    ADD CONSTRAINT "FK_f47458a36c743b14e0371b70a6e" FOREIGN KEY ("categoryId") REFERENCES public.categories(id);


--
-- Name: SCHEMA public; Type: ACL; Schema: -; Owner: santiago
--

REVOKE USAGE ON SCHEMA public FROM PUBLIC;


--
-- PostgreSQL database dump complete
--

\unrestrict MB0pduShI8224segouhHIZCQR7e4Jh25ZhCLGhftUYOQsBWzao1HQrb5VUKDyuI


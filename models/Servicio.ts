// models/Servicio.ts
import {
  DataTypes,
  InferAttributes,
  InferCreationAttributes,
  Model,
} from "sequelize";
import sequelize from "@/lib/sequelize";

export class Servicio extends Model<
  InferAttributes<Servicio>,
  InferCreationAttributes<Servicio>
> {
  // Clave temporal / identificador
  declare date_id: string;
  declare period_start_date: string;
  declare year: number;
  declare month: number;
  declare quincena: number;

  // Columnas de servicios (todas double precision -> number | null)
  declare servicio_de_lavanderia: number | null;
  declare servicio_de_tintoreria: number | null;
  declare renta_de_vivienda: number | null;
  declare vivienda_propia: number | null;
  declare servicios_de_telefonia_fija: number | null;
  declare servicio_de_telefonia_movil: number | null;
  declare servicios_para_el_mantenimiento_reparacion_y_seguridad_de_la_vi: number | null;
  declare otros_servicios_relacionados_con_la_vivienda: number | null;
  declare servicio_domestico: number | null;
  declare consulta_medica: number | null;
  declare consulta_y_protesis_dental: number | null;
  declare atencion_medica_durante_el_parto: number | null;
  declare hospitalizacion_general: number | null;
  declare hospitalizacion_parto: number | null;
  declare operacion_quirurgica: number | null;
  declare analisis_clinicos: number | null;
  declare corte_de_cabello: number | null;
  declare sala_de_belleza_y_masajes: number | null;
  declare transporte_escolar: number | null;
  declare autobus_foraneo: number | null;
  declare transporte_aereo: number | null;
  declare lavado_y_engrasado_de_automovil: number | null;
  declare mantenimiento_de_automovil: number | null;
  declare reparacion_de_automovil: number | null;
  declare seguro_de_automovil: number | null;
  declare preescolar: number | null;
  declare primaria: number | null;
  declare secundaria: number | null;
  declare preparatoria: number | null;
  declare universidad: number | null;
  declare carrera_corta: number | null;
  declare ensenanza_adicional: number | null;
  declare guarderias_y_estancias_infantiles: number | null;
  declare servicios_turisticos_en_paquete: number | null;
  declare hoteles: number | null;
  declare servicio_de_internet: number | null;
  declare paquetes_de_internet_telefonia_y_television_de_paga: number | null;
  declare servicio_de_television_de_paga: number | null;
  declare streaming_de_peliculas_y_musica: number | null;
  declare servicios_para_mascotas: number | null;
  declare club_deportivo: number | null;
  declare servicios_recreativos_y_centros_nocturnos: number | null;
  declare cine: number | null;
  declare museos_y_sitios_culturales: number | null;
  declare paquetes_para_fiesta: number | null;
  declare loncherias_fondas_torterias_y_taquerias: number | null;
  declare restaurantes_y_similares: number | null;
  declare servicios_profesionales: number | null;
  declare servicios_funerarios: number | null;
}

Servicio.init(
  {
    date_id: {
      type: DataTypes.TEXT,
      allowNull: false,
      // La tabla no tiene PK explícita en el DDL,
      // pero usamos date_id como primaryKey lógico para el modelo.
      primaryKey: true,
    },
    period_start_date: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    year: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    month: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    quincena: {
      type: DataTypes.SMALLINT,
      allowNull: false,
    },

    servicio_de_lavanderia: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    servicio_de_tintoreria: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    renta_de_vivienda: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    vivienda_propia: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    servicios_de_telefonia_fija: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    servicio_de_telefonia_movil: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    servicios_para_el_mantenimiento_reparacion_y_seguridad_de_la_vi: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    otros_servicios_relacionados_con_la_vivienda: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    servicio_domestico: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    consulta_medica: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    consulta_y_protesis_dental: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    atencion_medica_durante_el_parto: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    hospitalizacion_general: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    hospitalizacion_parto: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    operacion_quirurgica: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    analisis_clinicos: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    corte_de_cabello: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    sala_de_belleza_y_masajes: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    transporte_escolar: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    autobus_foraneo: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    transporte_aereo: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    lavado_y_engrasado_de_automovil: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    mantenimiento_de_automovil: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    reparacion_de_automovil: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    seguro_de_automovil: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    preescolar: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    primaria: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    secundaria: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    preparatoria: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    universidad: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    carrera_corta: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    ensenanza_adicional: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    guarderias_y_estancias_infantiles: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    servicios_turisticos_en_paquete: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    hoteles: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    servicio_de_internet: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    paquetes_de_internet_telefonia_y_television_de_paga: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    servicio_de_television_de_paga: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    streaming_de_peliculas_y_musica: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    servicios_para_mascotas: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    club_deportivo: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    servicios_recreativos_y_centros_nocturnos: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    cine: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    museos_y_sitios_culturales: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    paquetes_para_fiesta: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    loncherias_fondas_torterias_y_taquerias: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    restaurantes_y_similares: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    servicios_profesionales: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    servicios_funerarios: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
  },
  {
    sequelize,
    tableName: "servicios",
    schema: "public",
    timestamps: false,
    modelName: "Servicio",
  }
);

export default Servicio;

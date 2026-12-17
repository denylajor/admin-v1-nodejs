/*M!999999\- enable the sandbox mode */ 
-- MariaDB dump 10.20-12.3.3-MariaDB, for Linux (x86_64)
--
-- Host: 127.0.0.1    Database: admin-v1
-- ------------------------------------------------------
-- Server version	8.0.46

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*M!100616 SET @OLD_NOTE_VERBOSITY=@@NOTE_VERBOSITY, NOTE_VERBOSITY=0 */;

--
-- Table structure for table `SequelizeMeta`
--

DROP TABLE IF EXISTS `SequelizeMeta`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `SequelizeMeta` (
  `name` varchar(255) CHARACTER SET utf8mb3 COLLATE utf8mb3_unicode_ci NOT NULL,
  PRIMARY KEY (`name`),
  UNIQUE KEY `name` (`name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `SequelizeMeta`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `SequelizeMeta` WRITE;
/*!40000 ALTER TABLE `SequelizeMeta` DISABLE KEYS */;
INSERT INTO `SequelizeMeta` VALUES
('20260705174136-create-users-table.js'),
('20260705174204-create-role-permissions-table.js'),
('20260705174211-create-user-tokens-table.js'),
('20260705174222-create-logs-table.js'),
('20260705181623-create-menu-tables.js'),
('20260712145430-create-masterdivisi-table.js'),
('20260712145436-create-masterbagian-table.js'),
('20260712145444-create-masterjabatan-table.js'),
('20260712150729-create-masterunitkerja-table.js'),
('20260712150959-create-profileuser-table.js'),
('20260821130205-create-mastergroupuker.js');
/*!40000 ALTER TABLE `SequelizeMeta` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `logs`
--

DROP TABLE IF EXISTS `logs`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `logs` (
  `id_log` bigint NOT NULL AUTO_INCREMENT,
  `user_id` bigint DEFAULT NULL,
  `action` varchar(100) DEFAULT NULL,
  `description` text,
  `ip_address` varchar(50) DEFAULT NULL,
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id_log`),
  KEY `user_id` (`user_id`),
  CONSTRAINT `logs_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `user` (`id_user`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `logs`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `logs` WRITE;
/*!40000 ALTER TABLE `logs` DISABLE KEYS */;
/*!40000 ALTER TABLE `logs` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `master_bagian`
--

DROP TABLE IF EXISTS `master_bagian`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `master_bagian` (
  `id_bagian` bigint NOT NULL AUTO_INCREMENT,
  `id_divisi` bigint NOT NULL DEFAULT '0',
  `nama_bagian` varchar(50) NOT NULL,
  `created_at` datetime DEFAULT NULL,
  `created_by` varchar(255) NOT NULL,
  `updated_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `updated_by` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id_bagian`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `master_bagian`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `master_bagian` WRITE;
/*!40000 ALTER TABLE `master_bagian` DISABLE KEYS */;
INSERT INTO `master_bagian` VALUES
(1,1,'IT Management',NULL,'Superadmin','2026-07-12 15:05:18',NULL);
/*!40000 ALTER TABLE `master_bagian` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `master_divisi`
--

DROP TABLE IF EXISTS `master_divisi`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `master_divisi` (
  `id_divisi` bigint NOT NULL AUTO_INCREMENT,
  `nama_divisi` varchar(50) NOT NULL,
  `kode_divisi` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL DEFAULT '-',
  `created_at` datetime DEFAULT NULL,
  `created_by` varchar(255) NOT NULL,
  `updated_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `updated_by` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id_divisi`),
  UNIQUE KEY `master_divisi_unique` (`kode_divisi`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `master_divisi`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `master_divisi` WRITE;
/*!40000 ALTER TABLE `master_divisi` DISABLE KEYS */;
INSERT INTO `master_divisi` VALUES
(1,'Bussiness Peformance Support Group','BPS',NULL,'Superadmin','2026-07-12 15:04:22',NULL),
(5,'Support Operation Network','SON','2026-08-28 00:38:13','Deni Lazor','2026-08-28 07:38:13','Deni Lazor');
/*!40000 ALTER TABLE `master_divisi` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `master_groupuker`
--

DROP TABLE IF EXISTS `master_groupuker`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `master_groupuker` (
  `id_groupuker` bigint NOT NULL AUTO_INCREMENT,
  `nama_groupuker` varchar(50) NOT NULL,
  `created_at` datetime DEFAULT NULL,
  `created_by` varchar(255) NOT NULL,
  `updated_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `updated_by` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id_groupuker`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `master_groupuker`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `master_groupuker` WRITE;
/*!40000 ALTER TABLE `master_groupuker` DISABLE KEYS */;
INSERT INTO `master_groupuker` VALUES
(1,'Kantor Pusat','2026-08-21 14:30:13','Deni Lazor','2026-08-21 14:36:56','Deni Lazor'),
(2,'Konvensional','2026-08-21 14:42:04','Deni Lazor','2026-08-21 14:42:04','Deni Lazor'),
(3,'Kolaborasi','2026-08-21 14:42:11','Deni Lazor','2026-08-21 14:42:11',NULL);
/*!40000 ALTER TABLE `master_groupuker` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `master_jabatan`
--

DROP TABLE IF EXISTS `master_jabatan`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `master_jabatan` (
  `id_jabatan` bigint NOT NULL AUTO_INCREMENT,
  `id_bagian` bigint NOT NULL DEFAULT '0',
  `nama_jabatan` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `created_at` datetime DEFAULT NULL,
  `created_by` varchar(255) NOT NULL,
  `updated_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `updated_by` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id_jabatan`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `master_jabatan`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `master_jabatan` WRITE;
/*!40000 ALTER TABLE `master_jabatan` DISABLE KEYS */;
INSERT INTO `master_jabatan` VALUES
(1,1,'Junior Programmer',NULL,'Superadmin','2026-07-12 15:04:53','Deni Lazor'),
(4,1,'Associate Engineer','2026-09-10 14:48:03','Deni Lazor','2026-09-10 14:48:03','Deni Lazor'),
(5,1,'Associate Programmer','2026-09-10 14:48:18','Deni Lazor','2026-09-10 14:48:18',NULL);
/*!40000 ALTER TABLE `master_jabatan` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `master_unitkerja`
--

DROP TABLE IF EXISTS `master_unitkerja`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `master_unitkerja` (
  `id_unitkerja` bigint NOT NULL AUTO_INCREMENT,
  `id_groupuker` bigint NOT NULL DEFAULT '1',
  `nama_unitkerja` varchar(50) NOT NULL,
  `kode_unitkerja` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `created_at` datetime DEFAULT NULL,
  `created_by` varchar(255) NOT NULL,
  `updated_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `updated_by` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  PRIMARY KEY (`id_unitkerja`),
  UNIQUE KEY `master_unitkerja_unique` (`kode_unitkerja`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `master_unitkerja`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `master_unitkerja` WRITE;
/*!40000 ALTER TABLE `master_unitkerja` DISABLE KEYS */;
INSERT INTO `master_unitkerja` VALUES
(1,1,'Kantor Pusat','666',NULL,'Superadmin','2026-07-12 15:09:23',NULL),
(6,2,'KC Cempaka Putih','01','2026-08-22 12:46:07','Deni Lazor','2026-08-22 12:46:07','Deni Lazor');
/*!40000 ALTER TABLE `master_unitkerja` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `menu`
--

DROP TABLE IF EXISTS `menu`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `menu` (
  `id_menu` bigint NOT NULL AUTO_INCREMENT,
  `nama_menu` varchar(50) NOT NULL,
  `url_menu` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL DEFAULT '#',
  `parent_id` bigint NOT NULL DEFAULT '0',
  `sort_order` bigint NOT NULL DEFAULT '0',
  `show_menu` bigint NOT NULL DEFAULT '0',
  `created_at` datetime DEFAULT NULL,
  `created_by` varchar(255) NOT NULL,
  `updated_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `updated_by` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id_menu`),
  KEY `idx_menu_url_show_sort` (`url_menu`,`show_menu`,`sort_order`),
  KEY `menu_url_menu_IDX` (`url_menu`) USING BTREE
) ENGINE=InnoDB AUTO_INCREMENT=18 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `menu`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `menu` WRITE;
/*!40000 ALTER TABLE `menu` DISABLE KEYS */;
INSERT INTO `menu` VALUES
(1,'Master Data','#',0,1,1,'2026-07-12 17:07:38','Superadmin','2026-07-12 10:07:38',NULL),
(2,'Master Menu','/admin-v1/MasterMenu',1,1,1,'2026-07-12 17:08:45','Superadmin','2026-07-12 10:08:45',NULL),
(3,'Master User','#',0,2,1,'2026-07-12 17:43:42','Superadmin','2026-07-12 10:43:42',NULL),
(4,'Master Unit Kerja','#',0,3,1,'2026-07-12 21:14:50','Superadmin','2026-07-12 14:14:50','Deni Lazor'),
(5,'Master Unit Kerja','/admin-v1/MasterUnitKerja',4,2,1,'2026-07-12 21:39:10','Superadmin','2026-07-12 14:39:10','Deni Lazor'),
(6,'Master Divisi','/admin-v1/MasterDivisi',4,3,1,'2026-07-12 21:39:40','Superadmin','2026-07-12 14:39:40','Deni Lazor'),
(7,'Master Bagian','/admin-v1/MasterBagian',4,4,1,'2026-07-12 21:42:04','Superadmin','2026-07-12 14:42:04','Deni Lazor'),
(8,'Master Jabatan','/admin-v1/MasterJabatan',4,5,1,'2026-07-12 21:42:47','Superadmin','2026-07-12 14:42:47','Deni Lazor'),
(9,'Master User','/admin-v1/MasterUser',3,1,1,'2026-07-19 15:06:24','Deni Lazor','2026-07-19 15:06:24','Deni Lazor'),
(10,'Permission User','/admin-v1/PermissionUser',3,2,1,'2026-07-19 15:12:12','Deni Lazor','2026-07-19 15:12:12',NULL),
(17,'Master Group Uker','/admin-v1/MasterGroupUnitkerja',4,1,1,'2026-08-21 12:50:08','Deni Lazor','2026-08-21 12:50:08','Deni Lazor');
/*!40000 ALTER TABLE `menu` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `role_permission`
--

DROP TABLE IF EXISTS `role_permission`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `role_permission` (
  `id_permission` bigint NOT NULL AUTO_INCREMENT,
  `id_jabatan` bigint NOT NULL DEFAULT '0',
  `id_menu` bigint NOT NULL DEFAULT '0',
  `perm_view` bigint NOT NULL DEFAULT '0',
  `perm_insert` bigint NOT NULL DEFAULT '0',
  `perm_update` bigint NOT NULL DEFAULT '0',
  `perm_delete` bigint NOT NULL DEFAULT '0',
  `perm_approv` bigint NOT NULL DEFAULT '0',
  `created_at` datetime DEFAULT NULL,
  `created_by` varchar(255) NOT NULL,
  `updated_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `updated_by` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id_permission`),
  KEY `role_permission_id_jabatan_IDX` (`id_jabatan`,`id_menu`) USING BTREE
) ENGINE=InnoDB AUTO_INCREMENT=111 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `role_permission`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `role_permission` WRITE;
/*!40000 ALTER TABLE `role_permission` DISABLE KEYS */;
INSERT INTO `role_permission` VALUES
(1,1,1,1,1,1,1,1,NULL,'superadmin','2026-07-19 12:10:56',NULL),
(2,1,2,1,1,1,1,1,NULL,'superadmin','2026-07-19 12:10:56',NULL),
(3,1,3,1,1,1,1,1,NULL,'superadmin','2026-07-19 12:10:56',NULL),
(4,1,4,1,1,1,1,1,NULL,'superadmin','2026-07-19 12:10:56',NULL),
(5,1,5,1,1,1,1,1,NULL,'superadmin','2026-07-19 12:10:56',NULL),
(6,1,6,1,1,1,1,1,NULL,'superadmin','2026-07-19 12:10:56',NULL),
(7,1,7,1,1,1,1,1,NULL,'superadmin','2026-07-19 12:10:56',NULL),
(8,1,8,1,1,1,1,1,NULL,'superadmin','2026-07-19 12:10:56',NULL),
(9,1,9,1,1,1,1,1,NULL,'superadmin','2026-07-19 12:10:56',NULL),
(10,1,10,1,1,1,1,1,NULL,'superadmin','2026-07-19 12:10:56',NULL),
(11,1,17,1,1,1,1,1,NULL,'superadmin','2026-07-19 12:10:56',NULL),
(23,4,3,0,0,0,0,0,'2026-09-16 04:49:31','Deni Lazor','2026-09-16 05:32:49','Deni Lazor'),
(24,4,1,0,0,0,0,0,'2026-09-16 04:49:31','Deni Lazor','2026-09-16 05:32:49','Deni Lazor'),
(25,4,17,0,0,0,0,0,'2026-09-16 04:49:31','Deni Lazor','2026-09-16 05:32:49','Deni Lazor'),
(26,4,6,0,0,0,0,0,'2026-09-16 04:49:31','Deni Lazor','2026-09-16 05:32:49','Deni Lazor'),
(27,4,10,0,0,0,0,0,'2026-09-16 04:49:31','Deni Lazor','2026-09-16 05:32:49','Deni Lazor'),
(28,4,7,0,0,0,0,0,'2026-09-16 04:49:31','Deni Lazor','2026-09-16 05:32:49','Deni Lazor'),
(29,4,9,0,0,0,0,0,'2026-09-16 04:49:31','Deni Lazor','2026-09-16 05:32:49','Deni Lazor'),
(30,4,5,0,0,0,0,0,'2026-09-16 04:49:31','Deni Lazor','2026-09-16 05:32:49','Deni Lazor'),
(31,4,4,0,0,0,0,0,'2026-09-16 04:49:31','Deni Lazor','2026-09-16 05:32:49','Deni Lazor'),
(32,4,2,0,0,0,0,0,'2026-09-16 04:49:31','Deni Lazor','2026-09-16 05:32:49','Deni Lazor'),
(33,4,8,0,0,0,0,0,'2026-09-16 04:49:31','Deni Lazor','2026-09-16 05:32:49','Deni Lazor'),
(100,5,1,1,0,0,0,0,'2026-09-16 17:42:40','Deni Lazor','2026-09-16 17:42:40','Deni Lazor'),
(101,5,2,1,0,0,0,0,'2026-09-16 17:42:40','Deni Lazor','2026-09-16 17:42:40','Deni Lazor'),
(102,5,3,1,0,0,0,0,'2026-09-16 17:42:40','Deni Lazor','2026-09-16 17:42:40','Deni Lazor'),
(103,5,9,1,0,0,0,0,'2026-09-16 17:42:40','Deni Lazor','2026-09-16 17:42:40','Deni Lazor'),
(104,5,10,1,0,0,0,0,'2026-09-16 17:42:40','Deni Lazor','2026-09-16 17:42:40','Deni Lazor'),
(105,5,4,1,0,0,0,0,'2026-09-16 17:42:40','Deni Lazor','2026-09-16 17:42:40','Deni Lazor'),
(106,5,5,1,0,0,0,0,'2026-09-16 17:42:40','Deni Lazor','2026-09-16 17:42:40','Deni Lazor'),
(107,5,6,1,0,0,0,0,'2026-09-16 17:42:40','Deni Lazor','2026-09-16 17:42:40','Deni Lazor'),
(108,5,7,1,0,0,0,0,'2026-09-16 17:42:40','Deni Lazor','2026-09-16 17:42:40','Deni Lazor'),
(109,5,8,1,0,0,0,0,'2026-09-16 17:42:40','Deni Lazor','2026-09-16 17:42:40','Deni Lazor'),
(110,5,17,1,0,0,0,0,'2026-09-16 17:42:40','Deni Lazor','2026-09-16 17:42:40','Deni Lazor');
/*!40000 ALTER TABLE `role_permission` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `sequelizemeta`
--

DROP TABLE IF EXISTS `sequelizemeta`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `sequelizemeta` (
  `name` varchar(255) CHARACTER SET utf8mb3 COLLATE utf8mb3_unicode_ci NOT NULL,
  PRIMARY KEY (`name`),
  UNIQUE KEY `name` (`name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `sequelizemeta`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `sequelizemeta` WRITE;
/*!40000 ALTER TABLE `sequelizemeta` DISABLE KEYS */;
INSERT INTO `sequelizemeta` VALUES
('20260705174136-create-users-table.js'),
('20260705174204-create-role-permissions-table.js'),
('20260705174211-create-user-tokens-table.js'),
('20260705174222-create-logs-table.js'),
('20260705181623-create-menu-tables.js'),
('20260712145430-create-masterdivisi-table.js'),
('20260712145436-create-masterbagian-table.js'),
('20260712145444-create-masterjabatan-table.js'),
('20260712150729-create-masterunitkerja-table.js'),
('20260712150959-create-profileuser-table.js');
/*!40000 ALTER TABLE `sequelizemeta` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `user`
--

DROP TABLE IF EXISTS `user`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `user` (
  `id_user` bigint NOT NULL AUTO_INCREMENT,
  `id_jabatan` bigint NOT NULL DEFAULT '0',
  `id_unitkerja` bigint NOT NULL DEFAULT '0',
  `username` varchar(50) NOT NULL,
  `pn` varchar(50) NOT NULL,
  `password` varchar(255) NOT NULL,
  `old_password` varchar(255) DEFAULT NULL,
  `last_seen` datetime DEFAULT NULL,
  `is_active` bigint NOT NULL DEFAULT '0',
  `created_at` datetime DEFAULT NULL,
  `created_by` varchar(255) NOT NULL,
  `updated_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `updated_by` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id_user`),
  UNIQUE KEY `user_username_IDX` (`username`) USING BTREE
) ENGINE=InnoDB AUTO_INCREMENT=12 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `user`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `user` WRITE;
/*!40000 ALTER TABLE `user` DISABLE KEYS */;
INSERT INTO `user` VALUES
(1,1,1,'superadmin','999999','$2b$10$LSwgadr1AGgDBa7YSVa8TOmqicy/i3xYQmegA3Dz3KcQTAY7/8TB2',NULL,NULL,1,NULL,'superadmin','2026-07-12 15:15:31','Deni Lazor'),
(11,5,1,'saulpaulus','000666','$2b$10$gvMLwXsxs5v2dIrX4MolaOT517D8aRhAWFHdDKO5l9vZPm05/cKQS',NULL,NULL,1,'2026-09-13 15:14:36','Deni Lazor','2026-09-13 15:14:36','Deni Lazor');
/*!40000 ALTER TABLE `user` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `user_profile`
--

DROP TABLE IF EXISTS `user_profile`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `user_profile` (
  `id_profile` bigint NOT NULL AUTO_INCREMENT,
  `id_user` varchar(50) NOT NULL,
  `nama_lengkap` varchar(50) NOT NULL,
  `no_telp` varchar(50) NOT NULL,
  `email` varchar(50) NOT NULL,
  `jenis_kelamin` varchar(10) NOT NULL,
  `alamat` text,
  `created_at` datetime DEFAULT NULL,
  `created_by` varchar(255) NOT NULL,
  `updated_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `updated_by` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id_profile`),
  UNIQUE KEY `user_profile_id_user_IDX` (`id_user`) USING BTREE
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `user_profile`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `user_profile` WRITE;
/*!40000 ALTER TABLE `user_profile` DISABLE KEYS */;
INSERT INTO `user_profile` VALUES
(1,'1','Deni Lazor','08123456789','denylazor11@gmail.com','L','Madrid, Spanyol',NULL,'Superandmin','2026-07-12 16:43:25',NULL),
(5,'11','Saul Paulus','08123456789','saul@gmal.com','L','Ambon','2026-09-13 15:14:36','Deni Lazor','2026-09-13 15:14:36',NULL);
/*!40000 ALTER TABLE `user_profile` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `users_tokens`
--

DROP TABLE IF EXISTS `users_tokens`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `users_tokens` (
  `id_token` bigint NOT NULL AUTO_INCREMENT,
  `user_id` bigint DEFAULT NULL,
  `token` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci,
  `refresh_token` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci,
  `device` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL,
  `expired_at` datetime DEFAULT NULL,
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `created_by` varchar(255) NOT NULL,
  `updated_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `updated_by` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id_token`),
  KEY `user_id` (`user_id`),
  CONSTRAINT `users_tokens_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `user` (`id_user`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=29 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users_tokens`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `users_tokens` WRITE;
/*!40000 ALTER TABLE `users_tokens` DISABLE KEYS */;
INSERT INTO `users_tokens` VALUES
(25,1,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwidXNlcm5hbWUiOiJzdXBlcmFkbWluIiwicm9sZSI6Ikp1bmlvciBQcm9ncmFtbWVyIiwiZGl2aXNpIjoiQnVzc2luZXNzIFBlZm9ybWFuY2UgU3VwcG9ydCBHcm91cCIsImJhZ2lhbiI6IklUIE1hbmFnZW1lbnQiLCJpYXQiOjE3ODkyODY1NzgsImV4cCI6MTc4OTI5NzM3OH0.PxXTLjsPnVzX7gCpLrVxHd3wnfptFQL0_5Vos00fR_U',NULL,'unknowns','2026-09-13 08:03:58','2026-09-13 08:02:58','Deni Lazor','2026-09-13 08:02:58',NULL),
(26,1,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwidXNlcm5hbWUiOiJzdXBlcmFkbWluIiwicm9sZSI6Ikp1bmlvciBQcm9ncmFtbWVyIiwiZGl2aXNpIjoiQnVzc2luZXNzIFBlZm9ybWFuY2UgU3VwcG9ydCBHcm91cCIsImJhZ2lhbiI6IklUIE1hbmFnZW1lbnQiLCJpYXQiOjE3ODkyODY1ODUsImV4cCI6MTc4OTI5NzM4NX0.l6jyoN2Xyzitm7lFusOHNHrU40ALGSbATBfsckjcHYw',NULL,'unknowns','2026-09-13 08:04:06','2026-09-13 08:03:06','Deni Lazor','2026-09-13 08:03:05',NULL),
(27,1,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwidXNlcm5hbWUiOiJzdXBlcmFkbWluIiwicm9sZSI6Ikp1bmlvciBQcm9ncmFtbWVyIiwiZGl2aXNpIjoiQnVzc2luZXNzIFBlZm9ybWFuY2UgU3VwcG9ydCBHcm91cCIsImJhZ2lhbiI6IklUIE1hbmFnZW1lbnQiLCJpYXQiOjE3ODkyODY1OTQsImV4cCI6MTc4OTI5NzM5NH0.ovc1h8AeEBiEemXHFsgkXIMrWkzxpB-ZxZ4o-Ob8NVA',NULL,'unknowns','2026-09-13 08:04:15','2026-09-13 08:03:15','Deni Lazor','2026-09-13 08:03:14',NULL),
(28,1,'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwidXNlcm5hbWUiOiJzdXBlcmFkbWluIiwicm9sZSI6Ikp1bmlvciBQcm9ncmFtbWVyIiwiZGl2aXNpIjoiQnVzc2luZXNzIFBlZm9ybWFuY2UgU3VwcG9ydCBHcm91cCIsImJhZ2lhbiI6IklUIE1hbmFnZW1lbnQiLCJpYXQiOjE3ODkyODY2NTUsImV4cCI6MTc4OTI5NzQ1NX0.nW0b5psS12SExJuWhtrj4hl4DiFaa45jbXigJ5DKl9Q',NULL,'unknowns','2026-09-13 08:05:15','2026-09-13 08:04:15','Deni Lazor','2026-09-13 08:04:15',NULL);
/*!40000 ALTER TABLE `users_tokens` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Temporary table structure for view `v_masterbagian`
--

DROP TABLE IF EXISTS `v_masterbagian`;
/*!50001 DROP VIEW IF EXISTS `v_masterbagian`*/;
SET @saved_cs_client     = @@character_set_client;
SET character_set_client = utf8mb4;
/*!50001 CREATE VIEW `v_masterbagian` AS SELECT
 NULL AS `id_bagian`,
 NULL AS `id_divisi`,
 NULL AS `nama_bagian`,
 NULL AS `nama_divisi`,
 NULL AS `created_at`,
 NULL AS `created_by`,
 NULL AS `updated_at`,
 NULL AS `updated_by` */;
SET character_set_client = @saved_cs_client;

--
-- Temporary table structure for view `v_masterjabatan`
--

DROP TABLE IF EXISTS `v_masterjabatan`;
/*!50001 DROP VIEW IF EXISTS `v_masterjabatan`*/;
SET @saved_cs_client     = @@character_set_client;
SET character_set_client = utf8mb4;
/*!50001 CREATE VIEW `v_masterjabatan` AS SELECT
 NULL AS `id_jabatan`,
 NULL AS `id_bagian`,
 NULL AS `id_divisi`,
 NULL AS `nama_divisi`,
 NULL AS `nama_bagian`,
 NULL AS `nama_jabatan`,
 NULL AS `created_at`,
 NULL AS `created_by`,
 NULL AS `updated_at`,
 NULL AS `updated_by` */;
SET character_set_client = @saved_cs_client;

--
-- Temporary table structure for view `v_mastermenu`
--

DROP TABLE IF EXISTS `v_mastermenu`;
/*!50001 DROP VIEW IF EXISTS `v_mastermenu`*/;
SET @saved_cs_client     = @@character_set_client;
SET character_set_client = utf8mb4;
/*!50001 CREATE VIEW `v_mastermenu` AS SELECT
 NULL AS `id_menu`,
 NULL AS `nama_menu`,
 NULL AS `parent_id`,
 NULL AS `url_menu`,
 NULL AS `parent_menu`,
 NULL AS `sort_order`,
 NULL AS `show_menu`,
 NULL AS `created_at`,
 NULL AS `created_by`,
 NULL AS `updated_at`,
 NULL AS `updated_by` */;
SET character_set_client = @saved_cs_client;

--
-- Temporary table structure for view `v_masterunitkerja`
--

DROP TABLE IF EXISTS `v_masterunitkerja`;
/*!50001 DROP VIEW IF EXISTS `v_masterunitkerja`*/;
SET @saved_cs_client     = @@character_set_client;
SET character_set_client = utf8mb4;
/*!50001 CREATE VIEW `v_masterunitkerja` AS SELECT
 NULL AS `id_unitkerja`,
 NULL AS `id_groupuker`,
 NULL AS `nama_groupuker`,
 NULL AS `nama_unitkerja`,
 NULL AS `kode_unitkerja`,
 NULL AS `created_at`,
 NULL AS `created_by`,
 NULL AS `updated_at`,
 NULL AS `updated_by` */;
SET character_set_client = @saved_cs_client;

--
-- Temporary table structure for view `v_masteruser`
--

DROP TABLE IF EXISTS `v_masteruser`;
/*!50001 DROP VIEW IF EXISTS `v_masteruser`*/;
SET @saved_cs_client     = @@character_set_client;
SET character_set_client = utf8mb4;
/*!50001 CREATE VIEW `v_masteruser` AS SELECT
 NULL AS `id_user`,
 NULL AS `id_jabatan`,
 NULL AS `id_unitkerja`,
 NULL AS `nama_lengkap`,
 NULL AS `username`,
 NULL AS `pn`,
 NULL AS `password`,
 NULL AS `old_password`,
 NULL AS `email`,
 NULL AS `no_telp`,
 NULL AS `jenis_kelamin`,
 NULL AS `alamat`,
 NULL AS `nama_divisi`,
 NULL AS `nama_bagian`,
 NULL AS `nama_jabatan`,
 NULL AS `nama_unitkerja`,
 NULL AS `nama_groupuker`,
 NULL AS `kode_unitkerja`,
 NULL AS `is_active`,
 NULL AS `last_seen`,
 NULL AS `created_at`,
 NULL AS `created_by`,
 NULL AS `updated_at`,
 NULL AS `updated_by` */;
SET character_set_client = @saved_cs_client;

--
-- Temporary table structure for view `v_permissionuser`
--

DROP TABLE IF EXISTS `v_permissionuser`;
/*!50001 DROP VIEW IF EXISTS `v_permissionuser`*/;
SET @saved_cs_client     = @@character_set_client;
SET character_set_client = utf8mb4;
/*!50001 CREATE VIEW `v_permissionuser` AS SELECT
 NULL AS `id_menu`,
 NULL AS `id_permission`,
 NULL AS `id_jabatan`,
 NULL AS `parentMenu`,
 NULL AS `nama_menu`,
 NULL AS `url_menu`,
 NULL AS `parent_id`,
 NULL AS `sort_order`,
 NULL AS `perm_view`,
 NULL AS `perm_insert`,
 NULL AS `perm_update`,
 NULL AS `perm_delete`,
 NULL AS `perm_approv`,
 NULL AS `show_menu`,
 NULL AS `created_at`,
 NULL AS `created_by`,
 NULL AS `updated_at`,
 NULL AS `updated_by` */;
SET character_set_client = @saved_cs_client;

--
-- Dumping routines for database 'admin-v1'
--

--
-- Final view structure for view `v_masterbagian`
--

/*!50001 DROP VIEW IF EXISTS `v_masterbagian`*/;
/*!50001 SET @saved_cs_client          = @@character_set_client */;
/*!50001 SET @saved_cs_results         = @@character_set_results */;
/*!50001 SET @saved_col_connection     = @@collation_connection */;
/*!50001 SET character_set_client      = utf8mb4 */;
/*!50001 SET character_set_results     = utf8mb4 */;
/*!50001 SET collation_connection      = utf8mb4_0900_ai_ci */;
/*!50001 CREATE ALGORITHM=UNDEFINED */
/*!50013 DEFINER=`root`@`%` SQL SECURITY DEFINER */
/*!50001 VIEW `v_masterbagian` AS select `a`.`id_bagian` AS `id_bagian`,`a`.`id_divisi` AS `id_divisi`,`a`.`nama_bagian` AS `nama_bagian`,`b`.`nama_divisi` AS `nama_divisi`,`a`.`created_at` AS `created_at`,`a`.`created_by` AS `created_by`,`a`.`updated_at` AS `updated_at`,`a`.`updated_by` AS `updated_by` from (`master_bagian` `a` left join `master_divisi` `b` on((`a`.`id_divisi` = `b`.`id_divisi`))) */;
/*!50001 SET character_set_client      = @saved_cs_client */;
/*!50001 SET character_set_results     = @saved_cs_results */;
/*!50001 SET collation_connection      = @saved_col_connection */;

--
-- Final view structure for view `v_masterjabatan`
--

/*!50001 DROP VIEW IF EXISTS `v_masterjabatan`*/;
/*!50001 SET @saved_cs_client          = @@character_set_client */;
/*!50001 SET @saved_cs_results         = @@character_set_results */;
/*!50001 SET @saved_col_connection     = @@collation_connection */;
/*!50001 SET character_set_client      = utf8mb4 */;
/*!50001 SET character_set_results     = utf8mb4 */;
/*!50001 SET collation_connection      = utf8mb4_0900_ai_ci */;
/*!50001 CREATE ALGORITHM=UNDEFINED */
/*!50013 DEFINER=`root`@`%` SQL SECURITY DEFINER */
/*!50001 VIEW `v_masterjabatan` AS select `a`.`id_jabatan` AS `id_jabatan`,`a`.`id_bagian` AS `id_bagian`,`b`.`id_divisi` AS `id_divisi`,`c`.`nama_divisi` AS `nama_divisi`,`b`.`nama_bagian` AS `nama_bagian`,`a`.`nama_jabatan` AS `nama_jabatan`,`a`.`created_at` AS `created_at`,`a`.`created_by` AS `created_by`,`a`.`updated_at` AS `updated_at`,`a`.`updated_by` AS `updated_by` from ((`master_jabatan` `a` left join `master_bagian` `b` on((`a`.`id_bagian` = `b`.`id_bagian`))) left join `master_divisi` `c` on((`b`.`id_divisi` = `c`.`id_divisi`))) */;
/*!50001 SET character_set_client      = @saved_cs_client */;
/*!50001 SET character_set_results     = @saved_cs_results */;
/*!50001 SET collation_connection      = @saved_col_connection */;

--
-- Final view structure for view `v_mastermenu`
--

/*!50001 DROP VIEW IF EXISTS `v_mastermenu`*/;
/*!50001 SET @saved_cs_client          = @@character_set_client */;
/*!50001 SET @saved_cs_results         = @@character_set_results */;
/*!50001 SET @saved_col_connection     = @@collation_connection */;
/*!50001 SET character_set_client      = utf8mb4 */;
/*!50001 SET character_set_results     = utf8mb4 */;
/*!50001 SET collation_connection      = utf8mb4_0900_ai_ci */;
/*!50001 CREATE ALGORITHM=UNDEFINED */
/*!50013 DEFINER=`root`@`%` SQL SECURITY DEFINER */
/*!50001 VIEW `v_mastermenu` AS select `a`.`id_menu` AS `id_menu`,`a`.`nama_menu` AS `nama_menu`,`a`.`parent_id` AS `parent_id`,`a`.`url_menu` AS `url_menu`,ifnull(`b`.`nama_menu`,'-') AS `parent_menu`,`a`.`sort_order` AS `sort_order`,`a`.`show_menu` AS `show_menu`,`a`.`created_at` AS `created_at`,`a`.`created_by` AS `created_by`,`a`.`updated_at` AS `updated_at`,`a`.`updated_by` AS `updated_by` from (`menu` `a` left join `menu` `b` on((`a`.`parent_id` = `b`.`id_menu`))) */;
/*!50001 SET character_set_client      = @saved_cs_client */;
/*!50001 SET character_set_results     = @saved_cs_results */;
/*!50001 SET collation_connection      = @saved_col_connection */;

--
-- Final view structure for view `v_masterunitkerja`
--

/*!50001 DROP VIEW IF EXISTS `v_masterunitkerja`*/;
/*!50001 SET @saved_cs_client          = @@character_set_client */;
/*!50001 SET @saved_cs_results         = @@character_set_results */;
/*!50001 SET @saved_col_connection     = @@collation_connection */;
/*!50001 SET character_set_client      = utf8mb4 */;
/*!50001 SET character_set_results     = utf8mb4 */;
/*!50001 SET collation_connection      = utf8mb4_0900_ai_ci */;
/*!50001 CREATE ALGORITHM=UNDEFINED */
/*!50013 DEFINER=`root`@`%` SQL SECURITY DEFINER */
/*!50001 VIEW `v_masterunitkerja` AS select `a`.`id_unitkerja` AS `id_unitkerja`,`a`.`id_groupuker` AS `id_groupuker`,`b`.`nama_groupuker` AS `nama_groupuker`,`a`.`nama_unitkerja` AS `nama_unitkerja`,`a`.`kode_unitkerja` AS `kode_unitkerja`,`a`.`created_at` AS `created_at`,`a`.`created_by` AS `created_by`,`b`.`updated_at` AS `updated_at`,`b`.`updated_by` AS `updated_by` from (`master_unitkerja` `a` join `master_groupuker` `b` on((`a`.`id_groupuker` = `b`.`id_groupuker`))) */;
/*!50001 SET character_set_client      = @saved_cs_client */;
/*!50001 SET character_set_results     = @saved_cs_results */;
/*!50001 SET collation_connection      = @saved_col_connection */;

--
-- Final view structure for view `v_masteruser`
--

/*!50001 DROP VIEW IF EXISTS `v_masteruser`*/;
/*!50001 SET @saved_cs_client          = @@character_set_client */;
/*!50001 SET @saved_cs_results         = @@character_set_results */;
/*!50001 SET @saved_col_connection     = @@collation_connection */;
/*!50001 SET character_set_client      = utf8mb4 */;
/*!50001 SET character_set_results     = utf8mb4 */;
/*!50001 SET collation_connection      = utf8mb4_0900_ai_ci */;
/*!50001 CREATE ALGORITHM=UNDEFINED */
/*!50013 DEFINER=`root`@`%` SQL SECURITY DEFINER */
/*!50001 VIEW `v_masteruser` AS select `a`.`id_user` AS `id_user`,`a`.`id_jabatan` AS `id_jabatan`,`a`.`id_unitkerja` AS `id_unitkerja`,`f`.`nama_lengkap` AS `nama_lengkap`,`a`.`username` AS `username`,`a`.`pn` AS `pn`,`a`.`password` AS `password`,`a`.`old_password` AS `old_password`,`f`.`email` AS `email`,`f`.`no_telp` AS `no_telp`,`f`.`jenis_kelamin` AS `jenis_kelamin`,`f`.`alamat` AS `alamat`,`d`.`nama_divisi` AS `nama_divisi`,`c`.`nama_bagian` AS `nama_bagian`,`b`.`nama_jabatan` AS `nama_jabatan`,`e`.`nama_unitkerja` AS `nama_unitkerja`,`g`.`nama_groupuker` AS `nama_groupuker`,`e`.`kode_unitkerja` AS `kode_unitkerja`,`a`.`is_active` AS `is_active`,`a`.`last_seen` AS `last_seen`,`a`.`created_at` AS `created_at`,`a`.`created_by` AS `created_by`,`a`.`updated_at` AS `updated_at`,`a`.`updated_by` AS `updated_by` from ((((((`user` `a` join `master_jabatan` `b` on((`a`.`id_jabatan` = `b`.`id_jabatan`))) join `master_bagian` `c` on((`b`.`id_bagian` = `c`.`id_bagian`))) join `master_divisi` `d` on((`c`.`id_divisi` = `d`.`id_divisi`))) join `master_unitkerja` `e` on((`a`.`id_unitkerja` = `e`.`id_unitkerja`))) left join `user_profile` `f` on((`a`.`id_user` = `f`.`id_user`))) join `master_groupuker` `g` on((`e`.`id_groupuker` = `g`.`id_groupuker`))) */;
/*!50001 SET character_set_client      = @saved_cs_client */;
/*!50001 SET character_set_results     = @saved_cs_results */;
/*!50001 SET collation_connection      = @saved_col_connection */;

--
-- Final view structure for view `v_permissionuser`
--

/*!50001 DROP VIEW IF EXISTS `v_permissionuser`*/;
/*!50001 SET @saved_cs_client          = @@character_set_client */;
/*!50001 SET @saved_cs_results         = @@character_set_results */;
/*!50001 SET @saved_col_connection     = @@collation_connection */;
/*!50001 SET character_set_client      = utf8mb4 */;
/*!50001 SET character_set_results     = utf8mb4 */;
/*!50001 SET collation_connection      = utf8mb4_0900_ai_ci */;
/*!50001 CREATE ALGORITHM=UNDEFINED */
/*!50013 DEFINER=`root`@`%` SQL SECURITY DEFINER */
/*!50001 VIEW `v_permissionuser` AS select `a`.`id_menu` AS `id_menu`,`b`.`id_permission` AS `id_permission`,`b`.`id_jabatan` AS `id_jabatan`,ifnull(`c`.`nama_menu`,'-') AS `parentMenu`,`a`.`nama_menu` AS `nama_menu`,`a`.`url_menu` AS `url_menu`,`a`.`parent_id` AS `parent_id`,`a`.`sort_order` AS `sort_order`,`b`.`perm_view` AS `perm_view`,`b`.`perm_insert` AS `perm_insert`,`b`.`perm_update` AS `perm_update`,`b`.`perm_delete` AS `perm_delete`,`b`.`perm_approv` AS `perm_approv`,`a`.`show_menu` AS `show_menu`,`a`.`created_at` AS `created_at`,`a`.`created_by` AS `created_by`,`a`.`updated_at` AS `updated_at`,`a`.`updated_by` AS `updated_by` from ((`menu` `a` left join `role_permission` `b` on((`a`.`id_menu` = `b`.`id_menu`))) left join `menu` `c` on((`a`.`parent_id` = `c`.`id_menu`))) */;
/*!50001 SET character_set_client      = @saved_cs_client */;
/*!50001 SET character_set_results     = @saved_cs_results */;
/*!50001 SET collation_connection      = @saved_col_connection */;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*M!100616 SET NOTE_VERBOSITY=@OLD_NOTE_VERBOSITY */;

-- Dump completed on 2026-09-17  1:56:14

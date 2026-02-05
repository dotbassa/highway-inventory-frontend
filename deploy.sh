#!/bin/bash

set -e

echo "Iniciando deployment frontend "

DEPLOY_DIR="/var/www/org-name-frontend"
CONTAINER_NAME="org-name-frontend-builder"
IMAGE_NAME="org-name-frontend-build"

GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m'

print_step() {
    echo -e "${BLUE}==>${NC} ${GREEN}$1${NC}"
}

print_warning() {
    echo -e "${YELLOW} $1${NC}"
}

print_step "Verificando Docker..."
if ! command -v docker &> /dev/null; then
    echo "Docker no está instalado. Por favor instala Docker primero."
    exit 1
fi

print_step "Limpiando contenedores anteriores..."
docker rm -f $CONTAINER_NAME 2>/dev/null || true
docker rmi -f $IMAGE_NAME 2>/dev/null || true

print_step "Limpiando build anterior..."
rm -rf dist/

print_step "Construyendo imagen Docker..."
docker build -f Dockerfile.build -t $IMAGE_NAME .

print_step "Ejecutando build dentro del contenedor..."
docker create --name $CONTAINER_NAME $IMAGE_NAME

print_step "Copiando archivos del build..."
docker cp $CONTAINER_NAME:/app/dist ./dist

if [ ! -d "./dist" ] || [ ! -f "./dist/index.html" ]; then
    echo "Error: El build no se generó correctamente"
    docker rm -f $CONTAINER_NAME
    exit 1
fi

print_step "Build generado exitosamente"

print_step "Preparando directorio de deployment..."
sudo mkdir -p $DEPLOY_DIR

if [ -d "$DEPLOY_DIR" ] && [ "$(ls -A $DEPLOY_DIR)" ]; then
    print_warning "Creando backup del deployment anterior..."
    sudo cp -r $DEPLOY_DIR ${DEPLOY_DIR}_backup_$(date +%Y%m%d_%H%M%S)
fi

print_step "Limpiando directorio de deployment..."
sudo rm -rf $DEPLOY_DIR/*

print_step "Desplegando archivos..."
sudo cp -r dist/* $DEPLOY_DIR/

print_step "Configurando permisos..."
sudo chown -R www-data:www-data $DEPLOY_DIR
sudo chmod -R 755 $DEPLOY_DIR

print_step "Verificando deployment..."
if [ -f "$DEPLOY_DIR/index.html" ]; then
    echo "index.html encontrado"
else
    echo "Error: index.html no encontrado en $DEPLOY_DIR"
    exit 1
fi

print_step "Verificando configuración de Nginx..."
if sudo nginx -t; then
    echo "Configuración de Nginx OK"
else
    echo "Error en la configuración de Nginx"
    exit 1
fi

print_step "Recargando Nginx..."
sudo systemctl reload nginx

print_step "Limpiando recursos de Docker..."
docker rm -f $CONTAINER_NAME
docker rmi -f $IMAGE_NAME

print_step "Limpiando directorio dist local..."
rm -rf dist/

print_step "Verificando estado de Nginx..."
if sudo systemctl is-active --quiet nginx; then
    echo "Nginx está corriendo"
else
    echo "Nginx no está corriendo"
    exit 1
fi

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━"
echo "Deployment completado"
echo "━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "Resumen:"
echo "   • Archivos desplegados en: $DEPLOY_DIR"
echo "   • Nginx recargado correctamente"
echo "   • Contenedor e imagen Docker eliminados"
echo ""
echo "Aplicación disponible"
echo ""

import { menuData } from './data.js';
import { orderState } from './renderMenu.js';

function initOrderModule() {
    // 1. Crear e inyectar la barra flotante en la parte inferior
    const floatingBar = document.createElement('div');
    floatingBar.className = 'fixed bottom-0 left-0 w-full bg-dark-surface border-t border-wood/30 p-4 shadow-[0_-10px_40px_rgba(0,0,0,0.5)] z-50';
    floatingBar.innerHTML = `
        <div class="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div class="text-center sm:text-left">
                <p class="text-wood font-medium text-sm uppercase tracking-wider">Total a pagar</p>
                <p class="text-white text-2xl font-serif font-bold">${menuData.infoBase.precioMenuCompleto}</p>
            </div>
            <button id="btn-pedir-whatsapp" class="w-full sm:w-auto px-8 py-3 bg-wood hover:bg-wood-light text-dark font-bold rounded-xl transition-all shadow-lg shadow-wood/20 flex items-center justify-center gap-2 transform hover:-translate-y-1">
                <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 00-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                Hacer Pedido por WhatsApp
            </button>
        </div>
    `;
    document.body.appendChild(floatingBar);

    // Ajustar el padding inferior para que la barra no tape el texto del footer
    document.body.style.paddingBottom = '120px';

    // 2. Escuchar el clic del botón
    document.getElementById('btn-pedir-whatsapp').addEventListener('click', validateAndSend);
}

function validateAndSend() {
    // A. Validar Entrada
    if (!orderState.entrada) return alert('⚠️ Por favor, selecciona una Entrada (Paso 1).');
    
    // B. Validar Fondo dependiendo de la pestaña activa
    let fondoProcesado = '';
    if (orderState.fondo.tipo === 'armado') {
        if (!orderState.fondo.base || !orderState.fondo.proteina) return alert('⚠️ Por favor, selecciona tu Base y Proteína (Paso 2).');
        fondoProcesado = `${orderState.fondo.base} con ${orderState.fondo.proteina}`;
    } else if (orderState.fondo.tipo === 'especial') {
        if (!orderState.fondo.especialId) return alert('⚠️ Por favor, selecciona una Especialidad (Paso 2).');
        const especial = menuData.fondos.especiales.find(e => e.id === orderState.fondo.especialId);
        fondoProcesado = especial ? especial.nombre : 'Especialidad';
    } else if (orderState.fondo.tipo === 'vegetariano') {
        if (!orderState.fondo.vegetariano) return alert('⚠️ Por favor, selecciona una opción Vegetariana (Paso 2).');
        fondoProcesado = orderState.fondo.vegetariano;
    }

    // C. Validar Postre y Jugo
    if (!orderState.postre) return alert('⚠️ Por favor, selecciona un Postre (Paso 3).');
    if (!orderState.jugo) return alert('⚠️ Por favor, selecciona un Jugo (Paso 4).');

    // D. Alerta obligatoria de Transferencia
    const confirmar = confirm('💳 MÉTODO DE PAGO\\n\\nEl pago se realiza exclusivamente por Transferencia Bancaria al restaurante.\\n\\n¿Deseas continuar a WhatsApp para enviar el pedido?');
    if (!confirmar) return;

    // E. Construir el mensaje formateado
    const mensaje = `Hola Casa y Bar! Quiero pedir el Menú Completo (${menuData.infoBase.precioMenuCompleto}):

🍽️ *Entrada:* ${orderState.entrada}
🍲 *Fondo:* ${fondoProcesado}
🍮 *Postre:* ${orderState.postre}
🥤 *Jugo:* ${orderState.jugo}

Solicito los datos para realizar la transferencia.`;

    // F. Generar el enlace y abrir WhatsApp
    const numeroLimpiado = menuData.infoBase.whatsapp.replace('+', '');
    const url = `https://api.whatsapp.com/send?phone=${numeroLimpiado}&text=${encodeURIComponent(mensaje)}`;
    window.open(url, '_blank');
}

// Inicializar cuando el DOM esté listo
if (typeof window !== 'undefined') {
    document.addEventListener('DOMContentLoaded', initOrderModule);
}

document.addEventListener('DOMContentLoaded', async () => {
    const container = document.querySelector('#branches-list');

    if (!container) return;

    try {
        const { data: branches, error } = await supabaseClient
            .from('branches')
            .select('*')
            .eq('active', true)
            .order('name');

        if (error) throw error;

        if (!branches || branches.length === 0) {
            container.innerHTML = `
                <div class="col-12">
                    <div class="alert alert-info">
                        Nenhuma unidade cadastrada no momento.
                    </div>
                </div>
            `;
            return;
        }

        container.innerHTML = branches.map(branch => `
            <div class="col-md-6">
                <div class="branch-card">
                    <h2>${escapeHTML(branch.name)}</h2>
                    <p>${escapeHTML(branch.address || 'Endereço não informado')}</p>
                    <p><strong>Telefone:</strong> 
                        ${escapeHTML(branch.phone || 'Não informado')}
                    </p>
                    <p><strong>Horário:</strong> 
                        ${escapeHTML(branch.hours || 'Consulte a unidade')}
                    </p>

                    ${branch.address ? `
                        <iframe
                            class="branch-map"
                            src="https://www.google.com/maps?q=${encodeURIComponent(branch.address)}&output=embed"
                            loading="lazy"
                            allowfullscreen>
                        </iframe>
                    ` : ''}
                </div>
            </div>
        `).join('');

    } catch (error) {
        console.error('Erro ao carregar unidades:', error);

        container.innerHTML = `
            <div class="col-12">
                <div class="alert alert-danger">
                    Não foi possível carregar as unidades.
                </div>
            </div>
        `;
    }
});

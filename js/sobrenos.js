
document.addEventListener("DOMContentLoaded", async () => {

    const { data, error } = await BahAPI.getAbout();

    if (error) {
        console.warn(error.message);
        return;
    }

    if (!data) return;

    const set = (id, value) => {

        if (value) {
            document.getElementById(id).textContent = value;
        }

    };

    set("about-title", data.title);
    set("about-body", data.body);
    set("about-mission", data.mission);
    set("about-vision", data.vision);
    set("about-values", data.values_text);

    if (data.image_url) {

        document.getElementById("about-image").src =
            data.image_url;

    }

});

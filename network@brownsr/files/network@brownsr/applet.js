const Gio = imports.gi.Gio;
const Lang = imports.lang;
const Applet = imports.ui.applet;
const Main = imports.ui.main;
const Gettext = imports.gettext.domain('cinnamon');
const _ = Gettext.gettext;

function MyApplet(orientation, panel_height, instance_id) {
    this._init(orientation, panel_height, instance_id);
}

MyApplet.prototype = {
    __proto__: Applet.IconApplet.prototype,

    _init: function(orientation, panel_height, instance_id) {
        Applet.IconApplet.prototype._init.call(this, orientation, panel_height, instance_id);
        
        try {
            this.set_applet_icon_name("network-wired");
            this.set_applet_tooltip(_("Network"));
            this.network_path = 'network:///';
            this.network_directory =  Gio.file_new_for_uri(this.network_path);
            this.set_applet_icon_symbolic_name("network-server-symbolic");  
        }
        catch (e) {
            global.logError(e);
        }
    },
    

    on_applet_clicked: function(event) {
        this._opennetwork();
    },

    _opennetwork: function() {
        Gio.app_info_launch_default_for_uri(this.network_directory.get_uri(), null);
    },


};

function main(metadata, orientation, panel_height, instance_id) {
    let myApplet = new MyApplet(orientation, panel_height, instance_id);
    return myApplet;
}

split meta.grid {odal*odal*ansuz*ansuz*ansuz*ansuz*ansuz*odal*odal*odal*ansuz*hagalaz*hagalza*raido*wunje*hagalaz*odal*ionicl posroj deferencial mri: parser meta seti:raspoznaj sety: postroj deferencial diagram meta sety:razdely po classam sety*meta sety: razdeli po deferencialy*otstrojsya ot virtualnuh mashin meta setej*meta*sety 
    class grid:4g*5g*6g*3g*8g*9::otsrojsya ad virtualnaga hesh*mesh funkcij and simuljacij:perestroj deferencial diagrammu setej meta*sety*setej class grid:4g*5*4g*5g*6g*3g*8g*9g: razdeli virtual masune bo blokam:hex*assambly hex*virtual assaembly hex::posroj deferencial mri:: odal*odal8odal8odal*odal*odal8odal*hagalaz*hagalaz*hagalaz*hagalaz*hagalaz*ansuz*ansuz*ansuz*dagaz*dagaz*dagaz*wunje*wunje*ansuz*ansuz:wyvedy ludej iz meta sety:trassert servera meta sety*sety*hesh funkcij*mesh serverov*virtual machine:hacking*assambly*virtualiziruj koznuju posledovatelnost tablic paketov*pulov serverov:
    postroj deferencional mri:odal*odal*ansuz*ansuz*ansuz*ansuz*ansuz*odal*odal*odal*ansuz*hagalaz*hagalza*raido*wunje*hagalaz*odal*odal*odal*ansuz*ansuz*ansuz*ansuz*ansuz*odal*odal*odal*ansuz*hagalaz*hagalza*raido*wunje*hagalaz*odal;}

package webservices;

import javax.ws.rs.GET;
import javax.ws.rs.POST;
import javax.ws.rs.PUT;
import javax.ws.rs.DELETE;
import javax.ws.rs.Path;
import javax.ws.rs.PathParam;
import javax.ws.rs.Produces;
import javax.ws.rs.Consumes;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import metiers.UniteEnseignementBusiness;
import entities.UniteEnseignement;
import java.util.List;

@Path("/ue")
public class UEws {

	static UniteEnseignementBusiness ue = new UniteEnseignementBusiness();

    @Path("/all")
	@GET
	@Produces(MediaType.APPLICATION_JSON)
	public Response getAllUE() {
		List<UniteEnseignement> list = ue.getListeUE();
		return Response
                .status(200)
                .entity(list)
                .build();
	}

	// CREATE
	@POST
	@Consumes(MediaType.APPLICATION_JSON)
	@Produces(MediaType.APPLICATION_JSON)
	public Response addUE(UniteEnseignement newUE) {
		boolean added = ue.addUniteEnseignement(newUE);
		if (added) {
			return Response
                    .status(201)
                    .entity(newUE)
                    .build();
		} else {
			return Response
                    .status(400)
                    .entity("Failed to add")
                    .build();
		}
	}

	// UPDATE
	@Path("/{code}")
	@PUT
	@Consumes(MediaType.APPLICATION_JSON)
	@Produces(MediaType.APPLICATION_JSON)
	public Response updateUE(@PathParam("code") int code, UniteEnseignement updatedUE) {
		boolean updated = ue.updateUniteEnseignement(code, updatedUE);
		if (updated) {
			return Response
                    .status(200)
                    .entity(updatedUE)
                    .build();
		} else {
			return Response
                    .status(404)
                    .entity("not found")
                    .build();
		}
	}

	// DELETE
	@Path("/{code}")
	@DELETE
	@Produces(MediaType.APPLICATION_JSON)
	public Response deleteUE(@PathParam("code") int code) {
		boolean deleted = ue.deleteUniteEnseignement(code);
		if (deleted) {
			return Response
                    .status(200)
                    .entity("deleted")
                    .build();
		} else {
			return Response
                    .status(404)
                    .entity("not found")
                    .build();
		}
	}
}

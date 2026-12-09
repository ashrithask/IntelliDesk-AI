package com.intellidesk.ticket;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import java.util.List;
@Service
public class TicketService {
 private final TicketRepository repo;
 public TicketService(TicketRepository repo){this.repo=repo;}
 public List<Ticket> findAll(String status){
  if(status==null||status.isBlank()) return repo.findAllByOrderByCreatedAtDesc();
  try{return repo.findByStatusOrderByCreatedAtDesc(TicketStatus.valueOf(status.toUpperCase()));}
  catch(IllegalArgumentException e){throw new ResponseStatusException(HttpStatus.BAD_REQUEST,"Invalid status");}
 }
 public Ticket findOne(Long id){return repo.findById(id).orElseThrow(()->new ResponseStatusException(HttpStatus.NOT_FOUND,"Ticket not found"));}
 public Ticket create(TicketRequest r){Ticket t=new Ticket();apply(t,r);if(t.getCategory()==null)t.setCategory(TicketCategory.OTHER);if(t.getPriority()==null)t.setPriority(TicketPriority.MEDIUM);if(t.getStatus()==null)t.setStatus(TicketStatus.OPEN);return repo.save(t);}
 public Ticket update(Long id,TicketRequest r){Ticket t=findOne(id);apply(t,r);return repo.save(t);}
 public void delete(Long id){repo.delete(findOne(id));}
 public TicketStats stats(){return new TicketStats(repo.count(),repo.countByStatus(TicketStatus.OPEN),repo.countByStatus(TicketStatus.IN_PROGRESS),repo.countByStatus(TicketStatus.RESOLVED),repo.countByPriority(TicketPriority.HIGH));}
 private void apply(Ticket t,TicketRequest r){
  t.setTitle(r.title().trim());t.setDescription(r.description().trim());t.setRequesterName(r.requesterName().trim());t.setRequesterEmail(r.requesterEmail().trim());
  if(r.category()!=null)t.setCategory(r.category());if(r.priority()!=null)t.setPriority(r.priority());if(r.status()!=null)t.setStatus(r.status());if(r.aiSuggestion()!=null)t.setAiSuggestion(r.aiSuggestion());
 }
}
